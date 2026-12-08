import { ac, audio, pluck } from './audio.js';
import { FIGS, LEGEND, LESSONS, LEVELS, ORDER } from './catalog.js';
import { COL, noteName as nname } from './config.js';
import { $, $$ } from './dom.js';
import { G, focusFrets, setCamTarget } from './neck.js';
import { stopJam } from './jam.js';
import { renderNav } from './pages.js';
import { fb, setSummary, stopPractice, ui, where } from './practice.js';
import { S, st } from './state.js';

export function setFig(a) {
  a = a || [];
  $$('#figbox [data-h]').forEach((e) => e.classList.toggle('on', a.includes(+e.dataset.h)));
  $$('#figbox [data-b]').forEach((e) => e.classList.toggle('on', a.includes(+e.dataset.b)));
  $$('#figbox [data-lg]').forEach((e) => e.classList.toggle('on', a.includes(+e.dataset.lg)));
  $('#figbox').classList.toggle('dim', a.length > 0);
}
export function showStep(i) {
  S.teach = i >= 0 ? S.lesson.steps[i][1] : null;
  setFig(S.teach && S.teach.fig);
  $$('#steps li').forEach((l, j) => l.classList.toggle('on', j === i));
  if (S.teach && S.teach.p) setCamTarget(focusFrets(S.teach.p.map((p) => p[1])));
  else if (S.teach && S.teach.s) setCamTarget(0);
}
export let narr = null;
export function narrate() {
  stopNarr();
  const steps = S.lesson.steps,
    tok = { i: 0 };
  narr = tok;
  $('#narr').hidden = false;
  const voice = 'speechSynthesis' in window;
  let v = null;
  if (voice) {
    speechSynthesis.cancel();
    const vs = speechSynthesis.getVoices();
    v =
      vs.find((v) => /^es[-_](419|MX|US|EC|CO|AR)/i.test(v.lang)) ||
      vs.find((v) => /^es/i.test(v.lang));
  }
  const next = () => {
    if (narr !== tok) return;
    if (tok.i >= steps.length) {
      stopNarr();
      fb(
        S.lesson.notes.length
          ? '¡Listo! Pulsa el botón naranja para tocar'
          : 'Explicación terminada. Márcala como completada.',
        ''
      );
      return;
    }
    const k = tok.i++,
      [tx, p] = steps[k];
    showStep(k);
    $('#nStep').textContent = `Explicación · paso ${k + 1} de ${steps.length}`;
    $('#nText').textContent = tx;
    $('#nProg').style.width = ((k + 1) / steps.length) * 100 + '%';
    if (ac) {
      if (p.s) p.s.forEach((s, j) => pluck(s, 0, ac.currentTime + 0.2 + j * 0.4));
      else if (p.p && p.p.length < 4)
        p.p.forEach(([s, f], j) => pluck(s, f, ac.currentTime + 0.2 + j * 0.35));
    }
    const est = Math.max(2600, tx.length * 70);
    let done = false;
    const t0 = Date.now(),
      fin = () => {
        if (done) return;
        done = true;
        clearTimeout(tok.t);
        tok.t = setTimeout(next, Math.max(500, est * 0.75 - (Date.now() - t0)));
      };
    if (voice) {
      const u = new SpeechSynthesisUtterance(tx);
      u.lang = v ? v.lang : 'es-ES';
      if (v) u.voice = v;
      u.rate = 1;
      u.onend = fin;
      u.onerror = fin;
      speechSynthesis.speak(u);
      tok.t = setTimeout(fin, est * 1.8 + 1500);
    } else tok.t = setTimeout(fin, est);
  };
  next();
}
export function stopNarr() {
  if (narr) {
    clearTimeout(narr.t);
    narr = null;
  }
  try {
    speechSynthesis.cancel();
  } catch {
    // El navegador no tiene síntesis de voz.
  }
  $('#narr').hidden = true;
  showStep(-1);
}
$('#nStop').addEventListener('click', () => {
  stopNarr();
  fb('Voz detenida. Pulsa el botón naranja cuando quieras tocar', '');
});
$('#speak').addEventListener('click', () => {
  audio();
  stopPractice();
  narrate();
});
$('#hush').addEventListener('click', stopNarr);
export function selectLesson(id, auto) {
  stopPractice();
  stopNarr();
  stopJam();
  S.teach = null;
  S.lesson = LESSONS[id];
  const lv = LEVELS[S.lesson.level],
    has = S.lesson.notes.length > 0;
  $('#lMeta').innerHTML =
    `<span class="pill" style="background:linear-gradient(135deg,${lv.c[0]},${lv.c[1]})">Nivel ${S.lesson.level} · ${lv.t}</span><span>${S.lesson.kind === 'teoria' ? 'Teoría' : 'Ejercicio'}</span><span>${S.lesson.dur}</span>${st.done[id] ? '<span class="okp">✓ Completada</span>' : ''}`;
  $('#lTitle').textContent = S.lesson.title;
  $('#lGoal').textContent = S.lesson.goal;
  $('#yt').href = 'https://www.youtube.com/results?search_query=' + S.lesson.yt;
  $('#lAction').hidden = !S.lesson.action;
  $('#jamBtn').hidden = !S.lesson.jam;
  $('#jamOpts').hidden = !S.lesson.jam;
  ui();
  setSummary();
  if (S.lesson.jam) $('#jamKey').value = S.lesson.jam === true ? 'A' : S.lesson.jam;
  if (S.lesson.action) {
    $('#lAction').textContent = S.lesson.action.label;
    $('#lAction').href = S.lesson.action.href;
  }
  const fb2 = $('#figbox');
  fb2.hidden = !S.lesson.fig;
  if (S.lesson.fig) {
    fb2.innerHTML =
      FIGS[S.lesson.fig]() +
      `<ol class="legend">${LEGEND[S.lesson.fig].map((t, i) => `<li data-lg="${i + 1}" tabindex="0"><b>${i + 1}</b>${t}</li>`).join('')}</ol>`;
    $$('#figbox [data-lg]').forEach((li) => {
      const f = () => {
        stopNarr();
        setFig([+li.dataset.lg]);
      };
      li.addEventListener('click', f);
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') f();
      });
    });
  }
  $('#main').classList.toggle('figfirst', !!S.lesson.fig);
  $('#app').classList.toggle('noex', !has);
  $('#theoryBox').hidden = has;
  $('#steps').innerHTML = S.lesson.steps
    .map(([t], i) => `<li tabindex="0"><span>${i + 1}</span>${t}</li>`)
    .join('');
  $$('#steps li').forEach((l, i) => {
    const go = () => {
      audio();
      stopNarr();
      stopPractice();
      showStep(i);
      const p = S.lesson.steps[i][1];
      if (p.p && p.p.length < 4) p.p.forEach(([s, f], k) => pluck(s, f, ac.currentTime + k * 0.35));
      if (p.s) p.s.forEach((s, k) => pluck(s, 0, ac.currentTime + k * 0.3));
    };
    l.addEventListener('click', go);
    l.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') go();
    });
  });
  if (S.lesson.bpm) {
    $('#bpm').value = S.lesson.bpm;
    $('#bpmV').textContent = S.lesson.bpm + ' BPM';
  }
  fb(
    has
      ? 'Pulsa el botón naranja para empezar'
      : 'Lección teórica: escucha la explicación y explora el mástil',
    ''
  );
  $('#heard').textContent = '';
  if (G.W) setCamTarget(focusFrets(S.lesson.notes.map((n) => n.f)));
  renderNav();
  lastNx = undefined;
  $('#crLevel').textContent = 'Nivel ' + S.lesson.level + ' · ' + lv.t;
  $('#crLevel').href = '#nivel-' + S.lesson.level;
  $('#crLesson').textContent = S.lesson.title;
  const oi = ORDER.indexOf(id),
    pv = ORDER[oi - 1],
    nx = ORDER[oi + 1];
  $('#prevL').hidden = !pv;
  $('#nextL').hidden = !nx;
  if (pv) {
    $('#prevL').href = '#leccion-' + pv;
    $('#prevL').innerHTML = '<small>Anterior</small>← ' + LESSONS[pv].title;
  }
  if (nx) {
    $('#nextL').href = '#leccion-' + nx;
    $('#nextL').innerHTML = '<small>Siguiente</small>' + LESSONS[nx].title + ' →';
  }
  document.title = S.lesson.title + ' · PúaLibre';
  if (auto) {
    audio();
    setTimeout(narrate, auto === 2 ? 900 : 150);
  }
}
export let lastNx,
  lastCnt = -1;
export function updateLive() {
  const ns = S.lesson.notes;
  if (!ns.length) return;
  const nx =
    S.run && S.run.mode !== 'demo' ? (S.run.wait ? ns[S.run.idx] : ns.find((n) => !n.res)) : ns[0];
  const cnt = ns.filter((n) => n.res).length;
  if (nx !== lastNx) {
    lastNx = nx;
    if (nx) {
      const d = $('#nxDot');
      d.textContent = nx.ear ? '?' : nx.lab;
      d.style.background = COL[nx.s];
      $('#nxTxt').textContent = where(nx);
      $('#nxName').textContent = nx.ear
        ? 'Escucha y búscala en la guitarra'
        : nx.strum
          ? 'Rasgueo · el micrófono cuenta el golpe'
          : nx.chord
            ? `Acorde ${nx.chord} · suena ${nname(nx.m)}`
            : nx.shape
              ? 'Power chord · suena ' + nname(nx.m)
              : 'Suena ' + nname(nx.m);
      $('#nxK').textContent = S.run && S.run.mode !== 'demo' ? 'Toca ahora' : 'Primera nota';
    }
  }
  if (cnt !== lastCnt) {
    lastCnt = cnt;
    $('#pgTxt').textContent = `${cnt} / ${ns.length}`;
    $('#pgBar').style.width = (cnt / ns.length) * 100 + '%';
  }
}
