import { ac, audio, bursts, getMic, hear, master, mic, noiseBuf, stringBuf } from './audio.js';
import { BASE, COL, CONFIG, FRETS, noteName as nname } from './config.js';
import { $ } from './dom.js';
import { G, focusFrets, setCamTarget } from './neck.js';
import { JAM_KEYS, bluesChordRoot, inScale } from './scale.js';
import { S } from './state.js';

/* ---------- base para improvisar: blues en La con batería, bajo y acordes ---------- */
const LOOKAHEAD = 0.25;
/** Patrón boogie del bajo, en semitonos sobre la fundamental, una nota por corchea. */
const BOOGIE = [0, 0, 7, 7, 9, 9, 10, 9];

export let jam = null;

/** Sonido de cuerda grave, una octava más abajo y filtrado, para el bajo. */
function bass(m, t, bus) {
  const src = ac.createBufferSource(),
    lp = ac.createBiquadFilter(),
    g = ac.createGain();
  src.buffer = stringBuf(m);
  src.playbackRate.value = 0.5;
  lp.type = 'lowpass';
  lp.frequency.value = 520;
  g.gain.setValueAtTime(0.9, t);
  g.gain.setTargetAtTime(0, t + 0.22, 0.05);
  src.connect(lp).connect(g).connect(bus);
  src.start(t);
  src.stop(t + 0.6);
}
/** Acorde de séptima corto en los pulsos 2 y 4. */
function stab(root, t, bus) {
  [12, 16, 19, 22].forEach((iv) => {
    const src = ac.createBufferSource(),
      g = ac.createGain();
    src.buffer = stringBuf(root + iv);
    g.gain.setValueAtTime(0.16, t);
    g.gain.setTargetAtTime(0, t + 0.12, 0.04);
    src.connect(g).connect(bus);
    src.start(t);
    src.stop(t + 0.5);
  });
}
function noise(t, freq, q, gain, len, bus) {
  const src = ac.createBufferSource(),
    f = ac.createBiquadFilter(),
    g = ac.createGain();
  src.buffer = noiseBuf;
  f.type = 'bandpass';
  f.frequency.value = freq;
  f.Q.value = q;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + len);
  src.connect(f).connect(g).connect(bus);
  src.start(t);
}
function kick(t, bus) {
  const o = ac.createOscillator(),
    g = ac.createGain();
  o.frequency.setValueAtTime(120, t);
  o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
  g.gain.setValueAtTime(1.1, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
  o.connect(g).connect(bus);
  o.start(t);
  o.stop(t + 0.3);
}
/** Programa una corchea con swing: paso k = compás·8 + corchea. */
function schedule(k, t) {
  const bar = Math.floor(k / 8),
    e = k % 8,
    root = bluesChordRoot(bar, jam.key.bass),
    bus = jam.bus;
  bass(root + BOOGIE[e], t, bus);
  if (e === 0 || e === 4) kick(t, bus);
  if (e === 2 || e === 6) {
    noise(t, 1800, 0.8, 1.4, 0.16, bus);
    stab(root, t, bus);
  }
  noise(t, 8000, 1.2, e % 2 ? 0.35 : 0.6, 0.05, bus);
  if (e === 0) jam.bars.push({ t, bar });
}
function tickScheduler() {
  if (!jam) return;
  const spb = 60 / jam.bpm;
  while (true) {
    const k = jam.step,
      beatN = Math.floor(k / 2),
      t = jam.start + (beatN + (k % 2 ? 2 / 3 : 0)) * spb;
    if (t > ac.currentTime + LOOKAHEAD) break;
    schedule(k, t);
    jam.step++;
  }
}

/** Compás que suena ahora (0–11) o -1 si no hay base. */
export function currentBar() {
  if (!jam) return -1;
  let b = -1;
  for (const x of jam.bars) if (x.t <= ac.currentTime) b = x.bar;
  if (jam.bars.length > 8) jam.bars.splice(0, jam.bars.length - 8);
  return b % 12;
}

/** Arranca la base. key: 'A', 'E' o 'G' (ver JAM_KEYS). */
export async function startJam(bpm, useMic, key = 'A') {
  audio();
  stopJam();
  const bus = ac.createGain();
  bus.gain.value = 0.55;
  bus.connect(master);
  jam = {
    bpm,
    key: JAM_KEYS[key] || JAM_KEYS.A,
    start: ac.currentTime + 0.15,
    step: 0,
    bus,
    bars: [],
    timer: setInterval(tickScheduler, 60),
    stable: 0,
    cand: -1,
    last: -1,
    total: 0,
    good: 0,
  };
  tickScheduler();
  S.jamOn = true;
  S.jamKey = jam.key;
  if (G.W) setCamTarget(focusFrets([Math.max(0, jam.key.box - 1), jam.key.box + 4]));
  ui();
  if (useMic) await getMic();
  $('#fbk').textContent = mic
    ? `Improvisa con la pentatónica de ${jam.key.name} menor`
    : 'Sonando la base. Activa el micrófono para que cuente tus notas';
  $('#fbk').className = '';
}
export function stopJam() {
  if (!jam) return;
  clearInterval(jam.timer);
  const bus = jam.bus,
    res = { total: jam.total, good: jam.good };
  bus.gain.setTargetAtTime(0, ac.currentTime, 0.03);
  setTimeout(() => bus.disconnect(), 300);
  jam = null;
  S.jamOn = false;
  ui();
  if (res.total) {
    $('#fbk').textContent =
      `Base detenida · ${res.good} de ${res.total} notas en la escala (${Math.round((res.good / res.total) * 100)}%)`;
    $('#fbk').className = res.good / res.total >= 0.7 ? 'perfect' : 'ok';
  }
}
function ui() {
  const b = $('#jamBtn');
  if (!b) return;
  b.setAttribute('aria-pressed', !!jam);
  b.textContent = jam ? '■ Detener base' : '♫ Base para improvisar';
}

/** Posición del mástil más cercana a la caja del quinto traste para una nota. */
function nearBox(m) {
  let best = null,
    bd = 1e9;
  for (let s = 1; s <= 6; s++) {
    const f = m - BASE[s];
    if (f < 0 || f > FRETS) continue;
    const d = Math.abs(f - (jam.key.box + 1.5));
    if (d < bd) {
      bd = d;
      best = { s, f };
    }
  }
  return best;
}

/** Cada dos fotogramas: escucha, cuenta notas nuevas y dice si están en la escala. */
export function stepJam() {
  if (!jam || !mic || S.fc % 2) return;
  const P = CONFIG.practice,
    h = hear();
  S.heard = h;
  $('#pLvl').style.width = Math.min(100, mic.rms * CONFIG.meterScale) + '%';
  if (h < 0) {
    jam.stable = 0;
    if (mic.rms < P.silenceRms) jam.last = -1;
    return;
  }
  const m = Math.round(h);
  if (m === jam.cand) jam.stable++;
  else {
    jam.cand = m;
    jam.stable = 1;
  }
  if (jam.stable !== P.stableFramesWait || m === jam.last) return;
  jam.last = m;
  jam.total++;
  const ok = inScale(m, jam.key.pc);
  if (ok) jam.good++;
  const p = nearBox(m);
  if (p && G.W)
    bursts.push(
      ok
        ? { x: G.px(p.f), y: G.sy(p.s), c: COL[p.s], t: performance.now() / 1000 }
        : { x: G.px(p.f), y: G.sy(p.s), miss: 1, t: performance.now() / 1000 }
    );
  $('#heard').textContent =
    `${nname(m)} ${ok ? '✓ en la escala' : '✗ fuera de la escala'} · ${jam.good} de ${jam.total}`;
}
