import {
  ac,
  audio,
  bursts,
  events,
  getMic,
  gtr,
  hear,
  master,
  mic,
  pluck,
  setChan,
  setCrunch,
  setVol,
  setVolume,
  tick,
  voice,
} from './audio.js';
import { LESSONS, ORDER } from './catalog.js';
import { BASE, COL, CONFIG, STRING_NAMES as SN, noteName as nname } from './config.js';
import { createOnsetDetector } from './onset.js';
import { $, $$ } from './dom.js';
import { jam, startJam, stopJam } from './jam.js';
import { stopNarr } from './lesson.js';
import { G, focusFrets, setCamTarget } from './neck.js';
import { go, renderNav, renderRail, renderStats } from './pages.js';
import { S, addDay, save, st, streak, today } from './state.js';
import { setTuner, tunerOn } from './tuner.js';

/* ---------- práctica ---------- */
/** Atajo a los ajustes de la práctica. */
const P = CONFIG.practice;
export const COUNT = P.countIn;
export let mode = 'mic',
  pace = 'wait';
/**
 * ¿La nota escuchada coincide con la esperada? d = diferencia en semitonos.
 * Se acepta la octava de arriba (el micrófono a veces oye el armónico) y, en los
 * acordes, también la de abajo.
 */
/** Detector de rasgueos; se reinicia en cada intento. */
const onsets = createOnsetDetector();
const STRUM_NAME = { d: 'hacia abajo ↓', u: 'hacia arriba ↑' };
/** Margen tras un acierto en la guitarra de pantalla para que un rasgueo arrastrado cuente una vez. */
const VIRT_STRUM_GAP = 0.18;
export const isSameNote = (d, octaveBelow) => {
  const tol = P.toleranceSemitones;
  return Math.abs(d) < tol || Math.abs(d - 12) < tol || (octaveBelow && Math.abs(d + 12) < tol);
};
export const beat = () => ((ac.currentTime - S.run.start) * S.run.bpm) / 60 - COUNT;
export function fb(t, c) {
  const e = $('#fbk');
  e.textContent = t;
  e.className = c || '';
}
export const ICOPLAY = '<path d="M7 4.5v15l13-7.5Z" fill="#fff"/>',
  ICOSTOP = '<rect x="6" y="6" width="12" height="12" rx="2" fill="#fff"/>';
export let starting = false;
export async function start(m) {
  if (starting) return;
  starting = true;
  try {
    stopPractice();
    stopNarr();
    stopJam();
    if (tunerOn) await setTuner(false, true);
    audio();
    if (!S.lesson.notes.length) return;
    if (m === 'demo' && S.lesson.ear) return;
    // En móvil, al empezar se pliegan los ajustes y la práctica sube a la vista.
    if (COMPACT.matches) {
      openSettings(false);
      $(LANDSCAPE.matches ? '#strip' : '#app').scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
    if (m === 'mic') {
      const ok = await getMic();
      if (!ok) {
        fb('Sin micrófono: usa la guitarra de pantalla', 'miss');
        setMode('virt');
        return;
      }
    }
    S.lesson.notes.forEach((n) => {
      n.res = null;
      n.hits = 0;
    });
    onsets.reset();
    if (m !== 'demo' && (pace === 'wait' || S.lesson.ear)) {
      S.run = {
        mode: m,
        wait: true,
        idx: 0,
        vb: S.lesson.notes[0].b - 1.5,
        armed: true,
        peak: 0,
        lastM: -1,
        okc: 0,
        badc: 0,
        badCounted: false,
        wrongs: 0,
        firstTry: true,
        t0: performance.now(),
        gb: ac.createGain(),
        tb: ac.createGain(),
      };
      ui();
      $('#pLvlW').hidden = m !== 'mic';
      $('#heard').textContent = '';
      if (S.lesson.ear) {
        S.run.gb.connect(gtr);
        fb(`Escucha. ${where(S.lesson.notes[0])}`, '');
        playPrompt(S.lesson.notes[0], 0.4);
      } else fb(`Toca: ${where(S.lesson.notes[0])}`, '');
      return;
    }
    const bpm = +$('#bpm').value,
      spb = 60 / bpm,
      t0 = ac.currentTime + 0.2,
      last = S.lesson.notes[S.lesson.notes.length - 1].b;
    const gb = ac.createGain(),
      tb = ac.createGain();
    gb.connect(gtr);
    tb.connect(master);
    S.run = { mode: m, bpm, start: t0, end: last + 1.6, gb, tb };
    for (let i = 0; i <= COUNT + last; i++) tick(t0 + i * spb, i % 4 === 0, tb);
    if (m === 'demo')
      S.lesson.notes.forEach((n) => {
        const tt = t0 + (n.b + COUNT) * spb;
        if (n.strum) {
          strumChord(n, tt, gb);
          return;
        }
        pluck(n.s, n.f, tt, gb, n.bend);
        if (n.shape) n.shape.forEach(([s2, f2]) => pluck(s2, f2, tt, gb));
      });
    ui();
    fb(
      m === 'demo'
        ? 'Escucha y mira el mástil'
        : m === 'mic'
          ? 'Toca cuando el círculo se cierre'
          : 'Haz clic en la nota cuando el círculo se cierre',
      ''
    );
    $('#heard').textContent = '';
  } finally {
    starting = false;
  }
}
/** Toca un acorde rasgueado: abajo va de la cuerda grave a la aguda; arriba, al revés y más suave. */
export function strumChord(n, t, bus) {
  const all = [[n.s, n.f], ...n.shape].sort((a, b) => b[0] - a[0]);
  const list = n.strum === 'u' ? all.reverse().slice(0, 4) : all;
  list.forEach(([s, f], i) => pluck(s, f, t + i * 0.012, bus));
}
export const where = (n) =>
  n.ear
    ? n.ear.hint
    : n.strum
      ? `Rasguea ${n.chord} ${STRUM_NAME[n.strum]}`
      : (n.chord ? n.chord + ' · ' : n.shape ? n.lab + ' · ' : '') +
        `${SN[n.s]}, ${n.f ? 'traste ' + n.f : 'al aire'}` +
        (n.bend ? ' con bend de un tono' : '');
export const matchM = (n, m) =>
  !!n.strum || m === n.m || (n.shape && n.shape.some(([s2, f2]) => BASE[s2] + f2 === m));
export function ui() {
  const r = S.run && S.run.mode,
    practice = r && r !== 'demo';
  $('#playIco').innerHTML = practice ? ICOSTOP : ICOPLAY;
  $('#play').setAttribute('aria-label', practice ? 'Detener' : 'Empezar');
  // En móvil las etiquetas son más cortas para dejar sitio al resumen de ajustes.
  const short = COMPACT.matches;
  $('#demo').textContent = S.lesson.ear
    ? short
      ? '↻ Repetir'
      : '↻ Repetir sonido'
    : r === 'demo'
      ? short
        ? '■ Detener'
        : '■ Detener ejemplo'
      : short
        ? '▶ Ejemplo'
        : '▶ Escuchar ejemplo';
  $('#bpm').disabled = !!r;
  $$('[data-nav]').forEach((b) => (b.disabled = !!practice));
  $('#mMic').disabled =
    $('#mVirt').disabled =
    $('#pWait').disabled =
    $('#pTempo').disabled =
      !!practice;
}
export function stopPractice() {
  if (!S.run) return;
  const now = ac.currentTime;
  [S.run.gb, S.run.tb].forEach((g) => {
    g.gain.setTargetAtTime(0, now, 0.015);
    setTimeout(() => {
      try {
        g.disconnect();
      } catch {
        // Ya estaba desconectado.
      }
    }, 200);
  });
  for (let i = events.length - 1; i >= 0; i--) if (events[i].t > now) events.splice(i, 1);
  for (const s in voice) delete voice[s];
  S.run = null;
  S.heard = -1;
  $('#pLvlW').hidden = true;
  ui();
}
export function judge(n, db, lat) {
  if (lat) db -= (P.micLatencySeconds * S.run.bpm) / 60;
  const s = (Math.abs(db) * 60) / S.run.bpm;
  n.res = s < P.perfectSeconds ? 'perfect' : 'ok';
  bursts.push({ x: G.px(n.f), y: G.sy(n.s), c: COL[n.s], t: performance.now() / 1000 });
  fb(
    n.res === 'perfect' ? '¡Perfecto!' : db < 0 ? 'Bien, un poco antes' : 'Bien, un poco tarde',
    n.res
  );
}
export function judgeIn(m, fromMic) {
  const b = beat(),
    wb = (P.hitWindowBeats * S.run.bpm) / 60;
  const n = S.lesson.notes
    .filter((n) => !n.res && Math.abs(n.b - b) <= wb && !(fromMic && n.strum))
    .sort((a, c) => Math.abs(a.b - b) - Math.abs(c.b - b))[0];
  const since = performance.now() / 1000 - (S.run.lastHit || 0);
  if (!n) {
    if (!fromMic && since > VIRT_STRUM_GAP) fb('Todavía no: espera el círculo', 'ok');
    return;
  }
  if (n.strum && !fromMic) {
    if (since < VIRT_STRUM_GAP) return;
    S.run.lastHit = performance.now() / 1000;
    judge(n, b - n.b, false);
    return;
  }
  const d = m - n.m,
    okp = fromMic ? isSameNote(d, n.oct) : matchM(n, m);
  if (okp) {
    if (!fromMic || ++n.hits >= P.stableFramesTempo) judge(n, b - n.b, fromMic);
  } else if (!fromMic)
    fb(`Esa es ${nname(m)}: busca ${SN[n.s]}, ${n.f ? 'traste ' + n.f : 'al aire'}`, 'miss');
}
/**
 * Ejercicios de oído: suena la pregunta (las notas de referencia, si hay, y luego la
 * nota escondida) y el alumno la busca en la guitarra.
 */
export function playPrompt(n, delay = 0.4) {
  if (!S.run || !S.run.wait || !n.ear) return;
  const t = ac.currentTime + delay,
    seq = [...(n.ear.before || []), [n.s, n.f]];
  seq.forEach(([s, f], i) => pluck(s, f, t + i * 0.8, S.run.gb));
  S.run.lastPrompt = performance.now();
  // El micrófono no escucha mientras suena la pregunta (y un poco después), para no
  // confundir el sonido de los altavoces con lo que toca el alumno.
  S.run.muteUntil = performance.now() + (delay + seq.length * 0.8 + 1.4) * 1000;
}
export function advance() {
  const n = S.lesson.notes[S.run.idx];
  n.res = S.run.firstTry ? 'perfect' : 'ok';
  bursts.push({ x: G.px(n.f), y: G.sy(n.s), c: COL[n.s], t: performance.now() / 1000 });
  S.run.idx++;
  S.run.armed = false;
  S.run.peak = mic ? mic.rms : 0;
  S.run.lastM = n.m;
  S.run.okc = 0;
  S.run.badc = 0;
  S.run.badCounted = false;
  S.run.firstTry = true;
  if (S.run.idx >= S.lesson.notes.length) {
    finish();
    return;
  }
  const nx = S.lesson.notes[S.run.idx];
  if (n.ear) {
    fb(`¡Era ${nname(n.m)}! Escucha la siguiente. ${where(nx)}`, 'perfect');
    playPrompt(nx, 1.1);
    return;
  }
  fb(`${n.res === 'perfect' ? '¡Bien!' : '¡Eso es!'} Ahora: ${where(nx)}`, 'perfect');
}
export function wrong(m) {
  const n = S.lesson.notes[S.run.idx];
  if (!S.run.badCounted) {
    S.run.wrongs++;
    S.run.firstTry = false;
    S.run.badCounted = true;
  }
  if (n.ear) {
    fb(`Eso fue ${nname(m)}. Escucha otra vez y compara`, 'miss');
    if (performance.now() - (S.run.lastPrompt || 0) > 2500) playPrompt(n, 0.5);
    return;
  }
  fb(`Eso fue ${nname(m)}. Busca ${nname(n.m)}: ${where(n)}`, 'miss');
}
/** Un golpe del micrófono en «Con tempo»: califica el rasgueo pendiente más cercano. */
function strumHit(b) {
  const wb = (P.hitWindowBeats * S.run.bpm) / 60;
  const n = S.lesson.notes
    .filter((q) => q.strum && !q.res && Math.abs(q.b - b) <= wb + 0.1)
    .sort((a, c) => Math.abs(a.b - b) - Math.abs(c.b - b))[0];
  if (n) judge(n, b - n.b, true);
}
export function stepWait() {
  const n = S.lesson.notes[S.run.idx];
  if (n.strum && S.run.mode === 'mic' && S.fc % 2 === 0) {
    hear();
    $('#pLvl').style.width = Math.min(100, mic.rms * CONFIG.meterScale) + '%';
    $('#heard').textContent = `Escuchando golpes… ${where(n)}`;
    if (onsets.feed(mic.rms, ac.currentTime)) advance();
  } else if (S.run.mode === 'mic' && S.run.muteUntil > performance.now()) {
    $('#heard').textContent = 'Escucha la pregunta…';
  } else if (S.run.mode === 'mic' && S.fc % 2 === 0) {
    S.heard = hear();
    $('#pLvl').style.width = Math.min(100, mic.rms * CONFIG.meterScale) + '%';
    if (S.heard > 0) {
      const d = S.heard - n.m,
        ok = isSameNote(d, n.oct);
      if (!S.run.armed) {
        if (
          mic.rms < S.run.peak * P.reattackRatio ||
          Math.abs(S.heard - S.run.lastM) > P.toleranceSemitones
        )
          S.run.armed = true;
        S.run.peak = Math.max(S.run.peak, mic.rms);
      }
      $('#heard').textContent = `Escucho: ${nname(Math.round(S.heard))} · Toca: ${where(n)}`;
      if (S.run.armed && ok) {
        S.run.badc = 0;
        if (++S.run.okc >= P.stableFramesWait) advance();
      } else {
        S.run.okc = 0;
        if (
          S.run.armed &&
          !ok &&
          Math.abs(S.heard - S.run.lastM) > P.toleranceSemitones &&
          ++S.run.badc >= P.wrongFrames
        ) {
          wrong(Math.round(S.heard));
          S.run.badc = -P.wrongCooldown;
        }
      }
    } else {
      S.run.okc = 0;
      if (mic.rms < P.silenceRms) {
        S.run.armed = true;
        S.run.badCounted = false;
      }
      $('#heard').textContent = `Escuchando… Toca: ${where(n)}`;
    }
  }
  if (!S.run) return null;
  const cur = S.lesson.notes[Math.min(S.run.idx, S.lesson.notes.length - 1)];
  S.run.vb += (cur.b - S.run.vb) * 0.12;
  // En oído la cámara enfoca la zona de búsqueda, no la nota escondida.
  setCamTarget(
    focusFrets(
      cur.ear ? cur.ear.range : S.lesson.notes.slice(S.run.idx, S.run.idx + 3).map((q) => q.f)
    )
  );
  return S.run.vb;
}
export function stepRun() {
  if (S.run.wait) return stepWait();
  const b = beat();
  if (S.run.mode === 'mic' && S.fc % 2 === 0) {
    S.heard = hear();
    if (S.lesson.notes.some((n) => n.strum) && onsets.feed(mic.rms, ac.currentTime))
      strumHit(beat());
    const nx = S.lesson.notes.find((n) => !n.res);
    $('#heard').textContent =
      (S.heard > 0 ? `Escucho: ${nname(Math.round(S.heard))}` : 'Escuchando…') +
      (nx && b > -1 ? ` · Toca: ${SN[nx.s]}, ${nx.f ? 'traste ' + nx.f : 'al aire'}` : '');
    if (S.heard > 0) judgeIn(S.heard, true);
  }
  if (S.run.mode !== 'demo') {
    const wb = (P.hitWindowBeats * S.run.bpm) / 60;
    for (const n of S.lesson.notes)
      if (!n.res && b > n.b + wb) {
        n.res = 'miss';
        bursts.push({ x: G.px(n.f), y: G.sy(n.s), miss: 1, t: performance.now() / 1000 });
        fb('Se te pasó esa nota', 'miss');
      }
  }
  const up = S.lesson.notes.filter((n) => n.b >= b - 0.5 && n.b <= b + 2.5).map((n) => n.f);
  if (up.length) setCamTarget(focusFrets(up));
  if (b > S.run.end) finish();
  return b;
}
export function finish() {
  const m = S.run.mode,
    wasWait = !!S.run.wait,
    secs = Math.round((performance.now() - (S.run.t0 || 0)) / 1000);
  stopPractice();
  if (m === 'demo') {
    fb('Así suena. ¡Ahora tú!', '');
    return;
  }
  const ns = S.lesson.notes,
    hits = ns.filter((n) => n.res === 'perfect' || n.res === 'ok').length,
    perf = ns.filter((n) => n.res === 'perfect').length,
    acc = Math.round(((wasWait ? perf : hits) / ns.length) * 100),
    pass = acc >= P.passPercent;
  const xp = hits * CONFIG.xp.perNote + (pass ? CONFIG.xp.passBonus : 0);
  st.xp += xp;
  let nd = false;
  if (pass) {
    st.done[S.lesson.id] = true;
    st.today[today()] = (st.today[today()] || 0) + 1;
    nd = addDay();
  }
  save();
  renderRail();
  renderStats();
  $('#again').hidden = false;
  $('#mPct').textContent = acc + '%';
  $('#mRing').style.strokeDashoffset = 314;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => ($('#mRing').style.strokeDashoffset = 314 * (1 - acc / 100)))
  );
  $('#mRing').setAttribute('stroke', pass ? '#1aa657' : '#ff4d2d');
  $('#mBadge').textContent = pass ? 'Lección superada' : 'Casi lo tienes';
  $('#mBadge').className = 'badge' + (pass ? '' : ' no');
  $('#mTitle').textContent =
    acc >= 90
      ? `¡Dominado! Prueba a ${Math.min(140, +$('#bpm').value + 10)} BPM`
      : pass
        ? 'Bien tocado. Mañana, un poco más rápido'
        : 'Necesitas 70%. Baja el tempo y repite';
  $('#rHits').textContent = hits + ' de ' + ns.length;
  $('#rPerf').textContent = wasWait ? `${perf} a la primera · ${secs}s` : perf;
  $('#rXp').textContent = '+' + xp;
  const s = streak();
  $('#rStreak').textContent = nd
    ? `${s} ${s === 1 ? 'día' : 'días'} · ¡hoy suma!`
    : pass
      ? 'hoy ya sumaste'
      : 'sin cambios';
  if (m === 'virt')
    $('#mTitle').textContent += '. Repítela con tu guitarra para que cuente de verdad';
  if (wasWait && pass) $('#mTitle').textContent = '¡Completado! Ahora prueba en modo Con tempo';
  $('#songsH').hidden = !S.lesson.songs.length;
  $('#songs').innerHTML = S.lesson.songs
    .map(
      ([t, a, dsc, q]) =>
        `<li><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}"><b>${t} ↗</b><small>${a} · ${dsc}</small></a></li>`
    )
    .join('');
  $('#rPerfL').textContent = wasWait ? 'Precisión' : 'Justo a tiempo';
  setNextBtn();
  renderNav();
  openModal();
}
export function setNextBtn() {
  const i = ORDER.indexOf(S.lesson.id),
    nx = ORDER[i + 1];
  $('#mNext').hidden = !nx;
  if (nx) $('#mNext').textContent = 'Siguiente: ' + LESSONS[nx].title;
}
export function completeTheory() {
  if (!st.done[S.lesson.id]) {
    st.done[S.lesson.id] = true;
    st.xp += CONFIG.xp.theory;
    st.today[today()] = (st.today[today()] || 0) + 1;
  }
  const nd = addDay();
  save();
  renderRail();
  renderStats();
  renderNav();
  $('#mPct').textContent = '100%';
  $('#mRing').setAttribute('stroke', '#1aa657');
  $('#mRing').style.strokeDashoffset = 314;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => ($('#mRing').style.strokeDashoffset = 0))
  );
  $('#mBadge').textContent = 'Lección completada';
  $('#mBadge').className = 'badge';
  $('#mTitle').textContent = S.lesson.title;
  $('#rHits').textContent = S.lesson.steps.length + ' pasos';
  $('#rPerfL').textContent = 'Tipo';
  $('#rPerf').textContent = 'Teoría';
  $('#rXp').textContent = '+20';
  const s = streak();
  $('#rStreak').textContent = nd
    ? `${s} ${s === 1 ? 'día' : 'días'} · ¡hoy suma!`
    : 'hoy ya sumaste';
  $('#songsH').hidden = true;
  $('#songs').innerHTML = '';
  $('#again').hidden = true;
  setNextBtn();
  openModal();
}
export function openModal() {
  $('#modal').hidden = false;
  ($('#again').hidden ? $('#mNext') : $('#again')).focus();
}
export function closeModal() {
  $('#modal').hidden = true;
}
$('#mClose').addEventListener('click', closeModal);
$('#modal').addEventListener('click', (e) => {
  if (e.target.id === 'modal') closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#modal').hidden) closeModal();
});
$('#again').addEventListener('click', () => {
  closeModal();
  start(mode);
});
$('#mNext').addEventListener('click', () => {
  closeModal();
  const nx = ORDER[ORDER.indexOf(S.lesson.id) + 1];
  if (nx) go('leccion-' + nx);
});
$('#doneBtn').addEventListener('click', () => {
  stopNarr();
  completeTheory();
});
export function setMode(m) {
  mode = m;
  $('#mMic').setAttribute('aria-pressed', m === 'mic');
  $('#mVirt').setAttribute('aria-pressed', m === 'virt');
  setSummary();
}
export function setPace(p) {
  pace = p;
  $('#pWait').setAttribute('aria-pressed', p === 'wait');
  $('#pTempo').setAttribute('aria-pressed', p === 'tempo');
  setSummary();
}
/* ---------- ajustes plegables (solo se ven en móvil) ---------- */
/** Media query de la práctica compacta: móvil en vertical o teléfono en horizontal. */
export const COMPACT = matchMedia(
  '(max-width: 760px), (max-height: 520px) and (orientation: landscape) and (pointer: coarse)'
);
/** Teléfono en horizontal: al empezar se sube hasta la tablatura para ver también el mástil. */
const LANDSCAPE = matchMedia(
  '(max-height: 520px) and (orientation: landscape) and (pointer: coarse)'
);
COMPACT.addEventListener('change', () => ui());
/** Resume en el botón de ajustes el modo, el ritmo y el tempo elegidos. */
export function setSummary() {
  const parts = [mode === 'mic' ? 'Mi guitarra' : 'Pantalla'];
  if (S.lesson.notes.length) {
    parts.push(pace === 'wait' || S.lesson.ear ? 'A mi ritmo' : 'Con tempo');
    if (pace === 'tempo' && !S.lesson.ear) parts.push($('#bpm').value + ' BPM');
  }
  // Un ajuste por línea; el lector de pantalla los lee separados por comas.
  $('#setSum').replaceChildren(
    ...parts.map((p, i) => {
      const e = document.createElement('span');
      e.textContent = p;
      if (i < parts.length - 1) {
        const comma = document.createElement('span');
        comma.className = 'sr-only';
        comma.textContent = ', ';
        e.append(comma);
      }
      return e;
    })
  );
}
export function openSettings(open) {
  $('#app').classList.toggle('setopen', open);
  $('#setBtn').setAttribute('aria-expanded', open);
}
$('#setBtn').addEventListener('click', () =>
  openSettings(!$('#app').classList.contains('setopen'))
);
$('#pWait').addEventListener('click', () => setPace('wait'));
$('#pTempo').addEventListener('click', () => setPace('tempo'));
$('#mMic').addEventListener('click', () => {
  setMode('mic');
  getMic();
});
$('#mVirt').addEventListener('click', () => setMode('virt'));
$('#play').addEventListener('click', () => {
  if (S.run && S.run.mode !== 'demo') {
    stopPractice();
    fb('Detenido. Pulsa el botón naranja para volver a empezar', '');
  } else start(mode);
});
$('#demo').addEventListener('click', () => {
  if (S.lesson.ear) {
    if (S.run && S.run.wait) playPrompt(S.lesson.notes[S.run.idx], 0.1);
    else fb('Pulsa el botón naranja para empezar; luego puedes repetir el sonido', '');
    return;
  }
  if (S.run && S.run.mode === 'demo') {
    stopPractice();
    fb('Ejemplo detenido', '');
  } else start('demo');
});
$('#jamBtn').addEventListener('click', () => {
  if (jam) {
    stopJam();
    return;
  }
  stopPractice();
  stopNarr();
  startJam(+$('#jamBpm').value, mode === 'mic', $('#jamKey').value);
  $('#pLvlW').hidden = mode !== 'mic';
});
// Cambiar de tono o tempo con la base sonando la reinicia con los nuevos ajustes.
['#jamKey', '#jamBpm'].forEach((id) =>
  $(id).addEventListener('change', () => {
    if (jam) startJam(+$('#jamBpm').value, mode === 'mic', $('#jamKey').value);
  })
);
$('#bpm').addEventListener('input', (e) => {
  $('#bpmV').textContent = e.target.value + ' BPM';
  setSummary();
});
$('#vol').addEventListener('input', (e) => {
  setVolume(+e.target.value);
  setVol();
});
export function setCh(c) {
  setCrunch(c);
  $('#chCrunch').setAttribute('aria-pressed', c);
  $('#chClean').setAttribute('aria-pressed', !c);
  setChan();
  audio();
  [
    [6, 0],
    [5, 2],
    [4, 2],
  ].forEach(([s, f], i) => pluck(s, f, ac.currentTime + i * 0.025));
}
$('#chCrunch').addEventListener('click', () => setCh(true));
$('#chClean').addEventListener('click', () => setCh(false));
