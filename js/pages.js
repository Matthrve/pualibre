import { releaseMic } from './audio.js';
import { stopJam } from './jam.js';
import { FIGS, LESSONS, LEVELS, ORDER } from './catalog.js';
import { COL } from './config.js';
import { $, $$ } from './dom.js';
import { selectLesson, stopNarr } from './lesson.js';
import { closeModal, stopPractice, ui } from './practice.js';
import { S, nextUndone, st, streak, today } from './state.js';
import { dayKey as dk } from './store.js';
import { setTuner, tunerOn } from './tuner.js';

export const ICO = {
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="#7b61ff" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19V5"/></svg>',
  gtr: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4d2d"/><path d="M10 8v8l6-4Z" fill="#fff"/></svg>',
  done: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1aa657"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" stroke-width="2.4" fill="none"/></svg>',
  play: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4d2d"/><path d="M10 8v8l6-4Z" fill="#fff"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="#b5b5bf" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
};
export function renderRail() {
  const nx = nextUndone();
  $('#rail').innerHTML = LEVELS.map((lv, i) => {
    const ls = lv.ids.map((id) => LESSONS[id]),
      done = ls.filter((l) => st.done[l.id]).length,
      pct = Math.round((done / ls.length) * 100),
      first = ls.find((l) => !st.done[l.id]) || ls[0];
    const lines = [0, 1, 2, 3, 4, 5]
      .map(
        (k) =>
          `<line x1="0" y1="${40 + k * 20}" x2="100%" y2="${28 + k * 22}" stroke="#fff" stroke-opacity="${0.16 + k * 0.05}" stroke-width="${0.8 + k * 0.35}"/>`
      )
      .join('');
    return `<article class="lv" data-lv="${i}" tabindex="0" aria-label="Abrir nivel ${i}: ${lv.t}"><div class="art" style="background:linear-gradient(135deg,${lv.c[0]},${lv.c[1]})"><svg preserveAspectRatio="none" aria-hidden="true">${lines}</svg><span class="tag">${done}/${ls.length} completadas</span><span class="num">${i}</span></div>
  <div class="bd"><h3>${lv.t}</h3><div class="sub">${lv.sub}</div><div class="bar"><i style="width:${pct}%"></i></div>
  <ul class="ls">${ls.map((l) => `<li><button data-go="${l.id}" class="${l.id === nx ? 'nx' : ''}">${st.done[l.id] ? ICO.done : l.kind === 'teoria' ? ICO.book : ICO.gtr}<span>${l.title}</span><small>${l.dur}</small></button></li>`).join('')}</ul>
  <div class="lvbtns"><button class="go" data-go="${first.id}">${done === ls.length ? 'Repasar' : done ? 'Continuar' : 'Empezar'}</button><button class="see" data-lvb="${i}">Ver nivel →</button></div></div></article>`;
  }).join('');
  $$('#rail [data-go]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      openLesson(b.dataset.go);
    })
  );
  $$('#rail [data-lvb]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      go('nivel-' + b.dataset.lvb);
    })
  );
  $$('#rail [data-lv]').forEach((a) => {
    a.addEventListener('click', () => go('nivel-' + a.dataset.lv));
    a.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target === a) go('nivel-' + a.dataset.lv);
    });
  });
  $('#navPractice').href = '#leccion-' + nextUndone();
}
export let pendingAuto = false;
export function go(h) {
  pendingAuto = h.startsWith('leccion-');
  if (location.hash === '#' + h) route();
  else location.hash = h;
}
export function openLesson(id) {
  go('leccion-' + id);
}
export function miniNeck(l) {
  const pos = [];
  l.notes.forEach((n) => {
    pos.push([n.s, n.f]);
    (n.shape || []).forEach((p) => pos.push(p));
  });
  const fs = pos.map((p) => p[1]),
    mn = Math.min(...fs),
    mx = Math.max(...fs),
    f0 = Math.max(0, mn - 1),
    f1 = Math.max(f0 + 5, mx + 1),
    n = f1 - f0 + 1,
    W = 320,
    H = 120,
    cw = 280 / n,
    x = (f) => 24 + (f - f0 + 0.5) * cw,
    y = (s) => 16 + (s - 1) * 17;
  let g = `<rect x="24" y="8" width="280" height="102" rx="6" fill="#3a2114"/>`;
  for (let k = 0; k <= n; k++)
    g += `<rect x="${24 + k * cw - 1}" y="8" width="${k === 0 && f0 === 0 ? 5 : 2}" height="102" fill="${k === 0 && f0 === 0 ? '#efe6d0' : '#bdbdbd'}"/>`;
  for (let s2 = 1; s2 <= 6; s2++)
    g += `<line x1="18" x2="310" y1="${y(s2)}" y2="${y(s2)}" stroke="#e6e6e6" stroke-width="${0.8 + s2 * 0.25}"/>`;
  const seen = {};
  pos.forEach(([s2, f]) => {
    const k = s2 + ':' + f;
    if (seen[k]) return;
    seen[k] = 1;
    const cx2 = f === 0 ? 14 : x(f);
    g += `<circle cx="${cx2}" cy="${y(s2)}" r="8" fill="${COL[s2]}" stroke="#fff" stroke-width="1.5"/><text x="${cx2}" y="${y(s2) + 3.5}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="10" fill="#0b0b0f">${f}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" class="figsvg" aria-hidden="true">${g}</svg>`;
}
export function renderLevel(i) {
  const lv = LEVELS[i],
    ls = lv.ids.map((id) => LESSONS[id]),
    done = ls.filter((l) => st.done[l.id]).length,
    mins = ls.reduce((a, l) => a + parseInt(l.dur), 0),
    first = ls.find((l) => !st.done[l.id]) || ls[0];
  $('#lvBan').style.background = `linear-gradient(135deg,${lv.c[0]},${lv.c[1]})`;
  $('#lvNum').textContent = i;
  $('#lvKicker').textContent = 'Nivel ' + i;
  $('#lvTitle').textContent = lv.t;
  $('#lvSub').textContent = lv.sub;
  $('#lvCrumb').textContent = 'Nivel ' + i + ' · ' + lv.t;
  $('#lvLines').innerHTML = [0, 1, 2, 3, 4, 5]
    .map(
      (k) =>
        `<line x1="0" y1="${60 + k * 26}" x2="100%" y2="${40 + k * 30}" stroke="#fff" stroke-opacity="${0.12 + k * 0.04}" stroke-width="${0.8 + k * 0.4}"/>`
    )
    .join('');
  $('#lvStats').innerHTML =
    `<span><b>${ls.length}</b> lecciones</span><span><b>${ls.filter((l) => l.kind === 'teoria').length}</b> de teoría</span><span><b>${ls.filter((l) => l.kind !== 'teoria').length}</b> ejercicios</span><span><b>~${mins}</b> min</span>`;
  $('#lvBar').style.width = (done / ls.length) * 100 + '%';
  $('#lvProgTxt').textContent = `${done} de ${ls.length} completadas`;
  $('#lvStart').textContent =
    done === ls.length
      ? 'Repasar desde el inicio'
      : done
        ? 'Continuar: ' + first.title
        : 'Empezar: ' + first.title;
  $('#lvStart').href = '#leccion-' + (done === ls.length ? ls[0].id : first.id);
  $('#lvGrid').innerHTML = ls
    .map(
      (l, k) =>
        `<a class="lcard${st.done[l.id] ? ' done' : ''}" href="#leccion-${l.id}"><div class="thumb">${l.fig ? FIGS[l.fig]() : miniNeck(l)}</div><div class="lcb"><div class="lck"><span class="lnum" style="background:linear-gradient(135deg,${lv.c[0]},${lv.c[1]})">${k + 1}</span><span>${l.kind === 'teoria' ? 'Teoría' : 'Ejercicio'} · ${l.dur}</span>${st.done[l.id] ? '<span class="okp">✓ Hecha</span>' : ''}</div><h3>${l.title}</h3><p>${l.goal}</p><span class="open">${st.done[l.id] ? 'Repasar' : 'Abrir lección'} →</span></div></a>`
    )
    .join('');
  const pv = LEVELS[i - 1],
    nx = LEVELS[i + 1];
  $('#lvPrev').hidden = !pv;
  $('#lvNext').hidden = !nx;
  if (pv) {
    $('#lvPrev').href = '#nivel-' + (i - 1);
    $('#lvPrev').textContent = '← Nivel ' + (i - 1) + ' · ' + pv.t;
  }
  if (nx) {
    $('#lvNext').href = '#nivel-' + (i + 1);
    $('#lvNext').textContent = 'Nivel ' + (i + 1) + ' · ' + nx.t + ' →';
  }
}
export function renderNav() {
  const dn = ORDER.filter((id) => st.done[id]).length;
  $('#navProg').textContent = dn + '/' + ORDER.length;
  $('#navBar').style.width = (dn / ORDER.length) * 100 + '%';
  $('#lnav').innerHTML = LEVELS.map(
    (lv, i) =>
      `<div class="ng"><div class="nh"><i style="background:linear-gradient(135deg,${lv.c[0]},${lv.c[1]})">${i}</i>${lv.t}</div>${lv.ids
        .map((id) => {
          const l = LESSONS[id];
          return `<button class="ni${S.lesson && S.lesson.id === id ? ' on' : ''}" data-nav="${id}">${st.done[id] ? ICO.done : l.kind === 'teoria' ? ICO.book : ICO.gtr}<span>${l.title}</span><small>${l.dur}</small></button>`;
        })
        .join('')}</div>`
  ).join('');
  $$('#lnav [data-nav]').forEach((b) =>
    b.addEventListener('click', () => {
      if (innerWidth < 1000) $('#navD').open = false;
      go('leccion-' + b.dataset.nav);
    })
  );
  ui();
}
$('#prev').addEventListener('click', () => $('#rail').scrollBy({ left: -340, behavior: 'smooth' }));
$('#next').addEventListener('click', () => $('#rail').scrollBy({ left: 340, behavior: 'smooth' }));
export function renderStats() {
  const s = streak();
  $('#sStreak').textContent = s;
  $('#sStreakT').textContent = s === 1 ? 'día seguido' : 'días seguidos';
  const dn = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  let w = '';
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    w += `<div class="${st.days.includes(dk(d)) ? 'on' : ''}${i === 0 ? ' now' : ''}">${dn[d.getDay()]}<i></i></div>`;
  }
  $('#week').innerHTML = w;
  const lvl = Math.floor(st.xp / 100) + 1,
    rem = lvl * 100 - st.xp;
  $('#sXp').textContent = st.xp;
  $('#sLvl').textContent = `Nivel ${lvl} · faltan ${rem} XP para el ${lvl + 1}`;
  $('#sBar').style.width = 100 - rem + '%';
  const n = st.today[today()] || 0;
  $('#gTxt').textContent = Math.min(n, 1) + ' / 1';
  $('#gSub').textContent = n ? '¡Meta cumplida! Vuelve mañana' : 'lección superada hoy';
  $('#gRing').style.strokeDashoffset = n ? 0 : 289;
}

/* ---------- nav ---------- */
export let view = 'home';
export const nav = $('#nav');
export const onScroll = () => nav.classList.toggle('solid', scrollY > 40 || view !== 'home');
addEventListener('scroll', onScroll, { passive: true });
document.addEventListener(
  'click',
  (e) => {
    const a = e.target.closest('a[href^="#leccion-"]');
    if (a) pendingAuto = true;
  },
  true
);
export function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'inicio';
  let v = 'home',
    arg = null,
    m;
  if ((m = h.match(/^nivel-(\d)$/)) && LEVELS[+m[1]]) {
    v = 'level';
    arg = +m[1];
  } else if ((m = h.match(/^leccion-([a-z-]+)$/)) && LESSONS[m[1]]) {
    v = 'lesson';
    arg = m[1];
  } else if (h === 'racha') v = 'racha';
  else if (h === 'afinador') v = 'afinador';
  if (v !== 'lesson') {
    stopPractice();
    stopNarr();
    stopJam();
  }
  if (v !== 'afinador' && tunerOn) setTuner(false, true);
  if (v !== 'lesson' && !(v === 'afinador' && tunerOn)) releaseMic();
  $$('[data-view]').forEach((el) => {
    const on = el.dataset.view === v;
    el.hidden = !on;
    if (on) {
      el.classList.remove('vin');
      void el.offsetWidth;
      el.classList.add('vin');
    }
  });
  view = v;
  $$('.links a').forEach((a) =>
    a.classList.toggle('on', a.dataset.nv === (v === 'home' && h === 'ruta' ? 'ruta' : v))
  );
  onScroll();
  if (v === 'level') renderLevel(arg);
  if (v === 'lesson') {
    closeModal();
    selectLesson(arg, pendingAuto ? 1 : 0);
  }
  if (v !== 'lesson') document.title = 'PúaLibre · Aprende guitarra eléctrica';
  pendingAuto = false;
  if (v === 'home' && h === 'ruta') requestAnimationFrame(() => $('#ruta').scrollIntoView());
  else window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
