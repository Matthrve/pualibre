import { BASE, freqToMidi, midiToFreq as mtof } from './config.js';
import { $ } from './dom.js';
import { detectPitch } from './pitch.js';
import { S } from './state.js';

/* ---------- audio: cuerda pulsada + ampli ---------- */
export let ac = null,
  master,
  gtr,
  drive,
  shaper,
  post,
  cab,
  noiseBuf,
  vol = 7,
  crunch = true;
export const ks = {},
  voice = {};
export function curve(k, asym) {
  const n = 2048,
    c = new Float32Array(n),
    o = Math.tanh(k * asym);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    c[i] = (Math.tanh(k * (x + asym)) - o) / (1 + Math.abs(o));
  }
  return c;
}
export function audio() {
  if (ac) {
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain();
  master.connect(ac.destination);
  gtr = ac.createGain();
  const hp = ac.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 85;
  drive = ac.createGain();
  shaper = ac.createWaveShaper();
  shaper.oversample = '4x';
  const mid = ac.createBiquadFilter();
  mid.type = 'peaking';
  mid.frequency.value = 850;
  mid.Q.value = 0.9;
  mid.gain.value = 4;
  cab = ac.createBiquadFilter();
  cab.type = 'lowpass';
  cab.Q.value = 1.1;
  const cab2 = ac.createBiquadFilter();
  cab2.type = 'lowpass';
  cab2.frequency.value = 7000;
  post = ac.createGain();
  const conv = ac.createConvolver(),
    wet = ac.createGain();
  wet.gain.value = 0.18;
  const ir = ac.createBuffer(2, (ac.sampleRate * 1.3) | 0, ac.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < d.length; i++)
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  }
  conv.buffer = ir;
  gtr.connect(hp);
  hp.connect(drive);
  drive.connect(shaper);
  shaper.connect(mid);
  mid.connect(cab);
  cab.connect(cab2);
  cab2.connect(post);
  post.connect(master);
  post.connect(conv);
  conv.connect(wet);
  wet.connect(master);
  noiseBuf = ac.createBuffer(1, (ac.sampleRate * 0.03) | 0, ac.sampleRate);
  const nd = noiseBuf.getChannelData(0);
  for (let i = 0; i < nd.length; i++)
    nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / nd.length, 2);
  setChan();
  setVol();
  return ac;
}
export function setChan() {
  if (!ac) return;
  if (crunch) {
    drive.gain.value = 7;
    shaper.curve = curve(2.2, 0.12);
    post.gain.value = 0.32;
    cab.frequency.value = 4200;
  } else {
    drive.gain.value = 1.3;
    shaper.curve = curve(1, 0.02);
    post.gain.value = 0.75;
    cab.frequency.value = 6800;
  }
}
export function setVol() {
  if (master) master.gain.value = Math.pow(vol / 10, 2) * 1.3;
}
export function stringBuf(m) {
  if (ks[m]) return ks[m];
  const sr = ac.sampleRate,
    f = mtof(m),
    n = (sr * 3) | 0,
    b = ac.createBuffer(1, n, sr),
    d = b.getChannelData(0);
  const Pd = sr / f,
    N = Math.floor(Pd - 0.6),
    del = Pd - 0.5 - N,
    C = (1 - del) / (1 + del),
    line = new Float32Array(N);
  let lp = 0;
  for (let i = 0; i < N; i++) {
    lp = lp * 0.35 + (Math.random() * 2 - 1) * 0.65;
    line[i] = lp;
  }
  const pp = Math.max(1, Math.round(N * 0.13)),
    tmp = line.slice();
  let mean = 0;
  for (let i = 0; i < N; i++) {
    line[i] = tmp[i] - 0.9 * tmp[(i - pp + N) % N];
    mean += line[i];
  }
  mean /= N;
  for (let i = 0; i < N; i++) line[i] -= mean;
  const T = Math.min(4.5, Math.max(1.4, 1.6 + (64 - m) * 0.07)),
    rho = Math.pow(0.001, 1 / (f * T));
  let idx = 0,
    prev = 0,
    ax = 0,
    ay = 0,
    pk = 0;
  for (let i = 0; i < n; i++) {
    const cur = line[idx],
      l = rho * 0.5 * (cur + prev);
    prev = cur;
    const a = C * l + ax - C * ay;
    ax = l;
    ay = a;
    line[idx] = a;
    d[i] = cur;
    if (Math.abs(cur) > pk) pk = Math.abs(cur);
    if (++idx === N) idx = 0;
  }
  for (let i = 0; i < n; i++) d[i] *= 0.8 / pk;
  for (let i = 0; i < 64; i++) d[i] *= i / 64;
  return (ks[m] = b);
}
export const events = [],
  bursts = [],
  vib = {},
  press = {};
export function pluck(s, f, t, out, bend) {
  audio();
  t = t || ac.currentTime;
  const v = voice[s];
  if (v) {
    v.g.gain.setTargetAtTime(0, t, 0.012);
    try {
      v.src.stop(t + 0.08);
    } catch {
      // La nota anterior ya había terminado: no hay nada que detener.
    }
  }
  const src = ac.createBufferSource(),
    g = ac.createGain();
  src.buffer = stringBuf(BASE[s] + f);
  if (bend) {
    src.playbackRate.setValueAtTime(1, t + 0.15);
    src.playbackRate.linearRampToValueAtTime(Math.pow(2, bend / 12), t + 0.45);
  }
  g.gain.value = 0.9;
  src.connect(g);
  g.connect(out || gtr);
  src.start(t);
  voice[s] = { src, g };
  // Inserción ordenada por tiempo: evita reordenar toda la cola en cada nota.
  let i = events.length;
  while (i > 0 && events[i - 1].t > t) i--;
  events.splice(i, 0, { t, s, f });
}
export function tick(t, acc, out) {
  const src = ac.createBufferSource(),
    bp = ac.createBiquadFilter(),
    g = ac.createGain();
  src.buffer = noiseBuf;
  bp.type = 'bandpass';
  bp.frequency.value = acc ? 2600 : 1900;
  bp.Q.value = 5;
  g.gain.value = acc ? 2.2 : 1.4;
  src.connect(bp);
  bp.connect(g);
  g.connect(out || master);
  src.start(t);
}

/* ---------- micrófono ---------- */
export let mic = null;
export async function getMic() {
  if (mic) return mic;
  audio();
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw 0;
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
    const an = ac.createAnalyser();
    an.fftSize = 2048;
    const source = ac.createMediaStreamSource(stream);
    source.connect(an);
    mic = { stream, source, an, buf: new Float32Array(2048), rms: 0 };
    $('#micMsg').hidden = true;
    return mic;
  } catch {
    const t =
      window.self !== window.top
        ? 'Esta vista previa no deja usar el micrófono. Abre la versión publicada en https://matthrve.github.io/pualibre/ con Chrome, Edge o Firefox: ahí la app escucha tu guitarra. Mientras, practica con la guitarra de pantalla.'
        : 'No pude acceder al micrófono. Revisa el permiso del navegador (el candado junto a la dirección) y vuelve a intentarlo.';
    $('#micMsg').hidden = false;
    $('#micMsg').textContent = t;
    $('#tInfo').textContent = t;
    return null;
  }
}
/** Apaga el micrófono: detiene sus pistas para que el navegador quite el indicador de grabación. */
export function releaseMic() {
  if (!mic) return;
  mic.stream.getTracks().forEach((track) => track.stop());
  mic.source.disconnect();
  mic = null;
  S.heard = -1;
}
export function hear() {
  if (!mic) return -1;
  mic.an.getFloatTimeDomainData(mic.buf);
  const { freq, rms } = detectPitch(mic.buf, ac.sampleRate);
  mic.rms = rms;
  return freq > 0 ? freqToMidi(freq) : -1;
}

/** Cambia el volumen general (0 a 10). */
export function setVolume(v) {
  vol = v;
  setVol();
}
/** Elige el canal del ampli: crunch (true) o limpio (false). */
export function setCrunch(on) {
  crunch = on;
  setChan();
}
