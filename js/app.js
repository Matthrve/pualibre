{
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  const COL = {
    1: '#c08cff',
    2: '#4fd97f',
    3: '#ffa43a',
    4: '#45a8ff',
    5: '#ffd84a',
    6: '#ff5468',
  };
  const BASE = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };
  const NN = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
  const nname = (m) => NN[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  const SN = {
    1: '1ª cuerda',
    2: '2ª cuerda',
    3: '3ª cuerda',
    4: '4ª cuerda',
    5: '5ª cuerda',
    6: '6ª cuerda',
  };
  const FR = 22,
    mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const { LESSONS: RAW, LEVELS, FIGS, LEGEND } = window.PL_DATA;
  const LESSONS = {};
  for (const id in RAW) {
    const o = RAW[id];
    LESSONS[id] = Object.assign({}, o, {
      songs: o.songs || [],
      notes: (o.notes || []).map(([b, s, f, x]) => {
        x = x || {};
        return {
          b,
          s,
          f,
          m: BASE[s] + f + (x.bend || 0),
          bend: x.bend || 0,
          lab: x.lab != null ? x.lab : x.bend ? f + '↗' : String(f),
          shape: x.shape || null,
          oct: !!x.oct,
          res: null,
          hits: 0,
        };
      }),
    });
  }
  const ORDER = LEVELS.flatMap((l) => l.ids);
  const nextUndone = () => ORDER.find((id) => !st.done[id]) || ORDER[0];
  /* ---------- progreso ---------- */
  const KEY = 'pualibre-v3';
  let st = { xp: 0, streak: 0, last: null, days: [], done: {}, today: {} };
  try {
    const r = localStorage.getItem(KEY);
    if (r) st = Object.assign(st, JSON.parse(r));
  } catch (err) {
    console.warn('PúaLibre: no se pudo leer el progreso guardado', err);
  }
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(st));
    } catch (err) {
      console.warn('PúaLibre: no se pudo guardar el progreso', err);
    }
  };
  const dk = (d) =>
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0');
  const today = () => dk(new Date()),
    dd = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
  const streak = () => (st.last && dd(st.last, today()) <= 1 ? st.streak : 0);
  function addDay() {
    const t = today();
    if (st.last === t) return false;
    st.streak = st.last && dd(st.last, t) === 1 ? st.streak + 1 : 1;
    st.last = t;
    st.days.push(t);
    st.days = st.days.slice(-40);
    return true;
  }
  const ICO = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="#7b61ff" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19V5"/></svg>',
    gtr: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4d2d"/><path d="M10 8v8l6-4Z" fill="#fff"/></svg>',
    done: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1aa657"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" stroke-width="2.4" fill="none"/></svg>',
    play: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4d2d"/><path d="M10 8v8l6-4Z" fill="#fff"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="#b5b5bf" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  };
  function renderRail() {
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
  let pendingAuto = false;
  function go(h) {
    pendingAuto = h.startsWith('leccion-');
    if (location.hash === '#' + h) route();
    else location.hash = h;
  }
  function openLesson(id) {
    go('leccion-' + id);
  }
  function miniNeck(l) {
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
  function renderLevel(i) {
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
  function renderNav() {
    const dn = ORDER.filter((id) => st.done[id]).length;
    $('#navProg').textContent = dn + '/' + ORDER.length;
    $('#navBar').style.width = (dn / ORDER.length) * 100 + '%';
    $('#lnav').innerHTML = LEVELS.map(
      (lv, i) =>
        `<div class="ng"><div class="nh"><i style="background:linear-gradient(135deg,${lv.c[0]},${lv.c[1]})">${i}</i>${lv.t}</div>${lv.ids
          .map((id) => {
            const l = LESSONS[id];
            return `<button class="ni${lesson && lesson.id === id ? ' on' : ''}" data-nav="${id}">${st.done[id] ? ICO.done : l.kind === 'teoria' ? ICO.book : ICO.gtr}<span>${l.title}</span><small>${l.dur}</small></button>`;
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
  $('#prev').addEventListener('click', () =>
    $('#rail').scrollBy({ left: -340, behavior: 'smooth' })
  );
  $('#next').addEventListener('click', () =>
    $('#rail').scrollBy({ left: 340, behavior: 'smooth' })
  );
  function renderStats() {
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

  /* ---------- audio: cuerda pulsada + ampli ---------- */
  let ac = null,
    master,
    gtr,
    drive,
    shaper,
    post,
    cab,
    noiseBuf,
    vol = 7,
    crunch = true;
  const ks = {},
    voice = {};
  function curve(k, asym) {
    const n = 2048,
      c = new Float32Array(n),
      o = Math.tanh(k * asym);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      c[i] = (Math.tanh(k * (x + asym)) - o) / (1 + Math.abs(o));
    }
    return c;
  }
  function audio() {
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
  function setChan() {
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
  function setVol() {
    if (master) master.gain.value = Math.pow(vol / 10, 2) * 1.3;
  }
  function stringBuf(m) {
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
  const events = [],
    bursts = [],
    vib = {},
    press = {};
  function pluck(s, f, t, out, bend) {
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
    events.push({ t, s, f });
    events.sort((a, c) => a.t - c.t);
  }
  function tick(t, acc, out) {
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
  let mic = null;
  async function getMic() {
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
  function releaseMic() {
    if (!mic) return;
    mic.stream.getTracks().forEach((track) => track.stop());
    mic.source.disconnect();
    mic = null;
    heard = -1;
  }
  function detect(buf, sr) {
    const n = buf.length;
    let r = 0;
    for (let i = 0; i < n; i++) r += buf[i] * buf[i];
    r = Math.sqrt(r / n);
    if (mic) mic.rms = r;
    if (r < 0.005) return -1;
    const minL = Math.floor(sr / 1000),
      maxL = Math.floor(sr / 70),
      N = n - maxL - 2,
      c = new Float32Array(maxL + 2);
    let mx = 0;
    for (let l = minL; l <= maxL + 1; l++) {
      let s = 0;
      for (let i = 0; i < N; i++) s += buf[i] * buf[i + l];
      c[l] = s;
      if (l <= maxL && s > mx) mx = s;
    }
    let c0 = 0;
    for (let i = 0; i < N; i++) c0 += buf[i] * buf[i];
    if (mx <= 0 || mx / c0 < 0.55) return -1;
    for (let l = minL + 1; l < maxL; l++) {
      if (c[l] > 0.9 * mx && c[l] >= c[l - 1] && c[l] >= c[l + 1]) {
        const a = c[l - 1],
          b = c[l],
          d = c[l + 1],
          den = a - 2 * b + d,
          p = den ? (a - d) / (2 * den) : 0;
        return sr / (l + p);
      }
    }
    return -1;
  }
  function hear() {
    if (!mic) return -1;
    mic.an.getFloatTimeDomainData(mic.buf);
    const f = detect(mic.buf, ac.sampleRate);
    return f > 0 ? 12 * Math.log2(f / 440) + 69 : -1;
  }

  /* ---------- mástil 2D ---------- */
  const cv = $('#neck'),
    cx = cv.getContext('2d');
  let G = {},
    stat = null,
    cam = 0,
    camT = 0,
    hover = null,
    mouse = { in: false, x: 0, y: 0, type: 'mouse' },
    touched = false;
  function rng(a) {
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function geo() {
    const W = cv.clientWidth,
      H = cv.clientHeight,
      f1 = Math.max(95, Math.min(170, W / 7.5)),
      L = f1 / (1 - Math.pow(2, -1 / 12)),
      nut = 150,
      Y0 = H * 0.12,
      Y1 = H * 0.8;
    const fx = (f) => nut + L * (1 - Math.pow(2, -f / 12));
    G = {
      W,
      H,
      L,
      nut,
      Y0,
      Y1,
      fx,
      len: fx(FR) + 170,
      sy: (s) => Y0 + ((s - 0.5) * (Y1 - Y0)) / 6,
      px: (f) => (f ? fx(f) - (fx(f) - fx(f - 1)) * 0.42 : nut - 28),
    };
  }
  function build() {
    geo();
    const { W, H, nut, Y0, Y1, fx, len } = G;
    if (!W) return;
    const d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * d;
    cv.height = H * d;
    cx.setTransform(d, 0, 0, d, 0, 0);
    stat = document.createElement('canvas');
    stat.width = Math.ceil(len * d);
    stat.height = Math.ceil(H * d);
    const g = stat.getContext('2d');
    g.scale(d, d);
    const R = rng(7);
    g.fillStyle = '#111117';
    g.fillRect(0, 0, len, H);
    const bx = fx(FR) + 20;
    const bg = g.createRadialGradient(bx + 260, H / 2, 20, bx + 260, H / 2, 360);
    bg.addColorStop(0, '#ff6a4a');
    bg.addColorStop(0.5, '#b3122a');
    bg.addColorStop(1, '#2a0408');
    g.fillStyle = bg;
    g.beginPath();
    g.ellipse(bx + 300, H / 2, 330, H * 0.62, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#f2ecdd';
    g.fillRect(bx + 60, Y0 + 4, 46, Y1 - Y0 - 8);
    g.fillStyle = '#8c877e';
    for (let s = 1; s <= 6; s++) {
      g.beginPath();
      g.arc(bx + 83, G.sy(s), 3.2, 0, 7);
      g.fill();
    }
    const hs = g.createLinearGradient(0, Y0 - 30, 0, Y1 + 30);
    hs.addColorStop(0, '#e2bf86');
    hs.addColorStop(1, '#b8904f');
    g.fillStyle = hs;
    g.beginPath();
    g.moveTo(nut, Y0 - 2);
    g.lineTo(18, Y0 - 26);
    g.quadraticCurveTo(4, H / 2, 18, Y1 + 26);
    g.lineTo(nut, Y1 + 2);
    g.closePath();
    g.fill();
    const peg = (x, y, s) => {
      g.fillStyle = '#d9d6cf';
      g.beginPath();
      g.arc(x, y, 6, 0, 7);
      g.fill();
      g.strokeStyle = '#e4e0d8';
      g.lineWidth = [1, 1.1, 1.3, 1.6, 2, 2.4][s - 1];
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(nut, G.sy(s));
      g.stroke();
    };
    [3, 2, 1].forEach((s, i) => peg(40 + i * 34, Y0 - 10, s));
    [4, 5, 6].forEach((s, i) => peg(40 + i * 34, Y1 + 10, s));
    const wood = g.createLinearGradient(0, Y0, 0, Y1);
    wood.addColorStop(0, '#4a2c1b');
    wood.addColorStop(0.5, '#3a2114');
    wood.addColorStop(1, '#2a170d');
    g.fillStyle = wood;
    g.fillRect(nut, Y0, len - nut, Y1 - Y0);
    for (let i = 0; i < 520; i++) {
      const y = Y0 + R() * (Y1 - Y0),
        x = nut + R() * (len - nut),
        l = 40 + R() * 260;
      g.strokeStyle = R() < 0.5 ? 'rgba(20,8,3,.35)' : 'rgba(120,70,40,.18)';
      g.lineWidth = 0.6 + R() * 1.4;
      g.beginPath();
      g.moveTo(x, y);
      g.bezierCurveTo(
        x + l * 0.3,
        y + (R() - 0.5) * 3,
        x + l * 0.7,
        y + (R() - 0.5) * 3,
        x + l,
        y + (R() - 0.5) * 2
      );
      g.stroke();
    }
    g.fillStyle = '#e9e1cf';
    g.fillRect(nut, Y0 - 3, len - nut, 3);
    g.fillRect(nut, Y1, len - nut, 3);
    const pearl = (x, y, r) => {
      const p = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
      p.addColorStop(0, '#fffdf6');
      p.addColorStop(0.6, '#d9e1e6');
      p.addColorStop(1, '#a9b3bc');
      g.fillStyle = p;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    };
    const mid = (f) => (fx(f) + fx(f - 1)) / 2,
      ir = Math.min(9, (Y1 - Y0) * 0.045);
    [3, 5, 7, 9, 15, 17, 19, 21].forEach((f) => pearl(mid(f), (Y0 + Y1) / 2, ir));
    pearl(mid(12), G.sy(2) + (G.sy(3) - G.sy(2)) / 2, ir);
    pearl(mid(12), G.sy(4) + (G.sy(5) - G.sy(4)) / 2, ir);
    for (let f = 1; f <= FR; f++) {
      const x = fx(f),
        m = g.createLinearGradient(x - 2, 0, x + 3, 0);
      m.addColorStop(0, '#6e6a64');
      m.addColorStop(0.5, '#f2efe9');
      m.addColorStop(1, '#77736c');
      g.fillStyle = 'rgba(0,0,0,.45)';
      g.fillRect(x + 3, Y0, 3, Y1 - Y0);
      g.fillStyle = m;
      g.fillRect(x - 2, Y0 - 3, 5, Y1 - Y0 + 6);
      g.fillStyle = [3, 5, 7, 9, 12, 15, 17, 19, 21].includes(f) ? '#d5d5de' : '#5d5d6a';
      g.font = '600 13px Inter,sans-serif';
      g.textAlign = 'center';
      g.fillText(f, mid(f), Y1 + 24);
    }
    g.fillStyle = '#efe6d0';
    g.fillRect(nut - 7, Y0 - 4, 9, Y1 - Y0 + 8);
    g.fillStyle = '#5d5d6a';
    g.fillText('0', nut - 28, Y1 + 24);
    camT = Math.min(camT, Math.max(0, len - W));
  }
  const clampCam = (x) => Math.max(0, Math.min(G.len - G.W, x));
  function focus(fs) {
    if (!fs.length) return 0;
    const xs = fs.map(G.px),
      a = Math.min(...xs),
      b = Math.max(...xs);
    return clampCam((a + b) / 2 - G.W / 2);
  }
  function hit(mx, my) {
    const wx = mx + cam;
    let f = null;
    if (wx > G.nut - 60 && wx < G.nut) f = 0;
    else
      for (let k = 1; k <= FR; k++)
        if (wx >= G.fx(k - 1) && wx < G.fx(k)) {
          f = k;
          break;
        }
    const sp = (G.Y1 - G.Y0) / 6,
      s = Math.round((my - G.Y0) / sp + 0.5);
    if (f === null || s < 1 || s > 6 || Math.abs(my - G.sy(s)) > sp * 0.55) return null;
    return { s, f };
  }
  function strY(s, x, now) {
    const v = vib[s];
    if (!v) return G.sy(s);
    const t = now - v.t;
    if (t > 3) {
      delete vib[s];
      return G.sy(s);
    }
    const x0 = v.f ? G.fx(v.f) : G.nut,
      xb = G.nut + G.L;
    if (x < x0) return G.sy(s);
    return (
      G.sy(s) +
      Math.min(3.2, 1.2 + (6 - s) * 0.35) *
        Math.exp(-t * 2.2) *
        Math.sin((Math.PI * (x - x0)) / (xb - x0)) *
        Math.sin(t * 2 * Math.PI * (11 + s * 2)) *
        2.2
    );
  }
  function arrowUp(x, y) {
    const t = performance.now() / 1000,
      o = ((t * 1.5) % 1) * 10;
    cx.strokeStyle = '#fff';
    cx.lineWidth = 3;
    cx.beginPath();
    cx.moveTo(x + 20, y + 6 - o);
    cx.lineTo(x + 20, y - 16 - o);
    cx.moveTo(x + 14, y - 10 - o);
    cx.lineTo(x + 20, y - 17 - o);
    cx.lineTo(x + 26, y - 10 - o);
    cx.stroke();
  }
  function ring(x, y, r, c, a, w) {
    cx.globalAlpha = a;
    cx.strokeStyle = c;
    cx.lineWidth = w;
    cx.beginPath();
    cx.arc(x, y, r, 0, 7);
    cx.stroke();
    cx.globalAlpha = 1;
  }
  function dot(x, y, r, c, label, a) {
    cx.globalAlpha = a == null ? 1 : a;
    cx.fillStyle = c;
    cx.beginPath();
    cx.arc(x, y, r, 0, 7);
    cx.fill();
    cx.strokeStyle = 'rgba(255,255,255,.85)';
    cx.lineWidth = 2;
    cx.stroke();
    if (label != null) {
      cx.fillStyle = '#0b0b0f';
      cx.font = `700 ${Math.round(r * (String(label).length > 2 ? 0.78 : String(label).length > 1 ? 0.95 : 1.1))}px Inter,sans-serif`;
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      cx.fillText(label, x, y + 1);
      cx.textBaseline = 'alphabetic';
    }
    cx.globalAlpha = 1;
  }
  let teach = null,
    lesson = LESSONS.riff,
    run = null,
    heard = -1;
  function drawNeck(now, b) {
    const { W, H } = G;
    if (!stat || !W) return;
    const d = stat.width / G.len;
    cx.clearRect(0, 0, W, H);
    cx.drawImage(stat, cam * d, 0, W * d, stat.height, 0, 0, W, H);
    cx.save();
    cx.translate(-cam, 0);
    const t = performance.now() / 1000;
    if (teach && teach.s)
      teach.s.forEach((s) => {
        cx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 4);
        cx.strokeStyle = COL[s];
        cx.lineWidth = 14;
        cx.beginPath();
        cx.moveTo(G.nut, G.sy(s));
        cx.lineTo(cam + W, G.sy(s));
        cx.stroke();
        cx.globalAlpha = 1;
      });
    const x0 = Math.max(G.nut, cam - 10),
      x1 = cam + W + 10;
    for (let s = 1; s <= 6; s++) {
      const w = [1.1, 1.4, 1.8, 2.4, 3, 3.6][s - 1],
        pts = [],
        v = vib[s],
        steps = v ? 60 : 1;
      for (let i = 0; i <= steps; i++) {
        const x = x0 + ((x1 - x0) * i) / steps;
        pts.push([x, strY(s, x, now)]);
      }
      const pl = (dy, c, lw, dash) => {
        cx.strokeStyle = c;
        cx.lineWidth = lw;
        cx.setLineDash(dash || []);
        cx.beginPath();
        pts.forEach(([x, y], i) => (i ? cx.lineTo(x, y + dy) : cx.moveTo(x, y + dy)));
        cx.stroke();
        cx.setLineDash([]);
      };
      pl(2.5, 'rgba(0,0,0,.5)', w);
      pl(0, v ? '#fff6e6' : '#c9c5bd', w);
      if (s >= 4) pl(0, 'rgba(60,55,48,.55)', w, [1.2, 1.3]);
      pl(-w * 0.25, 'rgba(255,255,255,.55)', 0.7);
      if (v && now - v.t < 0.6) {
        cx.globalAlpha = (1 - (now - v.t) / 0.6) * 0.6;
        pl(0, COL[s], w + 5);
        cx.globalAlpha = 1;
      }
    }
    if (!run) {
      const seen = {};
      lesson.notes.forEach((n) => {
        [[n.s, n.f, n.shape ? n.f : n.lab]].concat(n.shape || []).forEach(([s, f, l]) => {
          const k = s + ':' + f;
          if (seen[k]) return;
          seen[k] = 1;
          dot(G.px(f), G.sy(s), 11, COL[s], l == null ? f : l, 0.3);
        });
      });
    }
    if (teach && teach.p)
      teach.p.forEach(([s, f], i) => {
        const x = G.px(f),
          y = G.sy(s);
        ring(x, y, 16 + 3 * Math.sin(t * 5 + i), COL[s], 0.9, 2.5);
        dot(x, y, 12, COL[s], f);
      });
    for (const s in press) {
      const p = press[s];
      if (now - p.t > 0.35) {
        delete press[s];
        continue;
      }
      if (p.f > 0) dot(G.px(p.f), G.sy(s), 12, COL[s], p.f, 1 - (now - p.t) / 0.35);
    }
    if (run && run.wait) {
      for (let k = run.idx + 2; k >= run.idx; k--) {
        const n = lesson.notes[k];
        if (!n) continue;
        const x = G.px(n.f),
          y = G.sy(n.s);
        const a = k === run.idx ? 1 : k === run.idx + 1 ? 0.45 : 0.22;
        if (n.shape)
          n.shape.forEach(([s2, f2]) =>
            dot(G.px(f2), G.sy(s2), k === run.idx ? 12 : 10, COL[s2], f2, a)
          );
        if (k === run.idx) {
          ring(x, y, 18 + 4 * Math.sin(t * 6), COL[n.s], 0.95, 3);
          ring(x, y, 28 + 6 * Math.sin(t * 6), COL[n.s], 0.35, 2);
          dot(x, y, 13, COL[n.s], n.shape ? n.f : n.lab);
          if (n.bend) arrowUp(x, y);
        } else dot(x, y, 11, COL[n.s], n.shape ? n.f : n.lab, a);
      }
    } else if (run && b != null) {
      for (const n of lesson.notes) {
        if (n.res) continue;
        const dt = n.b - b;
        if (dt > 3.2 || dt < -0.6) continue;
        const x = G.px(n.f),
          y = G.sy(n.s),
          a = Math.max(0.15, 1 - dt / 3.2);
        if (dt > 0) ring(x, y, 12 + dt * 26, COL[n.s], a, 3);
        if (n.shape) n.shape.forEach(([s2, f2]) => dot(G.px(f2), G.sy(s2), 11, COL[s2], f2, a));
        dot(x, y, 12, COL[n.s], n.shape ? n.f : n.lab, a);
      }
    }
    if (heard > 0 && mic && run) {
      const m = Math.round(heard),
        tg = lesson.notes.find((n) => !n.res);
      let best = null,
        bd = 1e9;
      for (let s = 1; s <= 6; s++) {
        const f = m - BASE[s];
        if (f < 0 || f > FR) continue;
        const e = tg ? Math.abs(s - tg.s) * 3 + Math.abs(f - tg.f) : f;
        if (e < bd) {
          bd = e;
          best = { s, f };
        }
      }
      if (best) {
        const x = G.px(best.f),
          y = G.sy(best.s);
        cx.fillStyle = '#fff';
        cx.beginPath();
        cx.arc(x, y, 7, 0, 7);
        cx.fill();
        ring(x, y, 11, '#fff', 0.6, 2);
      }
    }
    for (let i = bursts.length - 1; i >= 0; i--) {
      const q = bursts[i],
        k = (t - q.t) / 0.5;
      if (k > 1) {
        bursts.splice(i, 1);
        continue;
      }
      if (q.miss) {
        cx.globalAlpha = 1 - k;
        cx.strokeStyle = '#ff5468';
        cx.lineWidth = 3;
        cx.beginPath();
        cx.moveTo(q.x - 9, q.y - 9);
        cx.lineTo(q.x + 9, q.y + 9);
        cx.moveTo(q.x + 9, q.y - 9);
        cx.lineTo(q.x - 9, q.y + 9);
        cx.stroke();
        cx.globalAlpha = 1;
      } else ring(q.x, q.y, 14 + k * 30, q.c, 1 - k, 4);
    }
    if (hover && !touched) {
      const x = G.px(hover.f),
        y = G.sy(hover.s),
        m = BASE[hover.s] + hover.f,
        lab = `${nname(m)} · ${SN[hover.s]}, ${hover.f ? 'traste ' + hover.f : 'al aire'}`;
      dot(x, y, 11, COL[hover.s], hover.f, 0.95);
      cx.font = '600 13px Inter,sans-serif';
      const tw = cx.measureText(lab).width + 18,
        lx = Math.min(Math.max(x - tw / 2, cam + 4), cam + W - tw - 4),
        ly = y < H / 2 ? y + 22 : y - 44;
      cx.fillStyle = 'rgba(8,8,11,.92)';
      cx.beginPath();
      cx.roundRect ? cx.roundRect(lx, ly, tw, 24, 8) : cx.rect(lx, ly, tw, 24);
      cx.fill();
      cx.fillStyle = '#fff';
      cx.textAlign = 'left';
      cx.fillText(lab, lx + 9, ly + 16);
    }
    cx.restore();
  }
  let dragging = null;
  cv.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    mouse = { in: true, x, y, type: e.pointerType };
    touched = e.pointerType !== 'mouse';
    if (dragging) {
      const dx = x - dragging.x,
        dy = y - dragging.y;
      if (
        dragging.pan ||
        (e.pointerType !== 'mouse' && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy))
      ) {
        dragging.pan = true;
        cam = camT = clampCam(cam - (x - dragging.lx));
        dragging.lx = x;
        return;
      }
      for (let s = 1; s <= 6; s++) {
        const sy = G.sy(s);
        if ((dragging.ly - sy) * (y - sy) < 0) {
          const h = hit(x, sy);
          if (h) play(h.s, h.f);
          dragging.moved = true;
        }
      }
      dragging.ly = y;
      dragging.lx = x;
    }
    hover = hit(x, y);
  });
  cv.addEventListener('pointerleave', () => {
    mouse.in = false;
    hover = null;
  });
  cv.addEventListener('pointerdown', (e) => {
    audio();
    const r = cv.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    touched = e.pointerType !== 'mouse';
    dragging = { x, y, lx: x, ly: y, pan: false, moved: false };
    cv.setPointerCapture(e.pointerId);
    if (e.pointerType === 'mouse') {
      const h = hit(x, y);
      if (h) {
        play(h.s, h.f);
        dragging.moved = true;
      }
    }
  });
  cv.addEventListener('pointerup', (e) => {
    const r = cv.getBoundingClientRect();
    if (dragging && !dragging.pan && !dragging.moved) {
      const h = hit(e.clientX - r.left, e.clientY - r.top);
      if (h) play(h.s, h.f);
    }
    dragging = null;
  });
  cv.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      camT = clampCam(camT + 120);
      e.preventDefault();
    }
    if (e.key === 'ArrowLeft') {
      camT = clampCam(camT - 120);
      e.preventDefault();
    }
  });
  function play(s, f) {
    pluck(s, f);
    if (run && run.mode === 'virt') {
      if (run.wait) {
        const n = lesson.notes[run.idx],
          m = BASE[s] + f;
        if (matchM(n, m)) advance();
        else wrong(m);
      } else judgeIn(BASE[s] + f, false);
    }
  }
  $('#hint').textContent = matchMedia('(hover:hover)').matches
    ? 'Mueve el ratón para recorrer el mástil · clic para tocar · arrastra en vertical para rasguear'
    : 'Desliza a los lados para recorrer el mástil · toca una cuerda para oírla';

  /* ---------- tira de tablatura ---------- */
  const sc = $('#strip'),
    sx = sc.getContext('2d');
  function sizeStrip() {
    const r = sc.getBoundingClientRect();
    if (!r.width) return;
    const d = Math.min(2, window.devicePixelRatio || 1);
    sc.width = r.width * d;
    sc.height = r.height * d;
    sx.setTransform(d, 0, 0, d, 0, 0);
  }
  const ro = new ResizeObserver(() => {
    build();
    sizeStrip();
  });
  ro.observe(cv);
  ro.observe(sc);
  const DIA = {
    0: [0, ''],
    1: [0, '#'],
    2: [1, ''],
    3: [1, '#'],
    4: [2, ''],
    5: [3, ''],
    6: [3, '#'],
    7: [4, ''],
    8: [4, '#'],
    9: [5, ''],
    10: [5, '#'],
    11: [6, ''],
  };
  function ln(c, a, b, x, y) {
    c.beginPath();
    c.moveTo(a, b);
    c.lineTo(x, y);
    c.stroke();
  }
  function drawStrip(b) {
    const W = sc.clientWidth,
      H = sc.clientHeight;
    if (!W) return;
    const c = sx;
    c.fillStyle = '#0d0d12';
    c.fillRect(0, 0, W, H);
    const hx = Math.max(70, Math.min(170, W * 0.16)),
      pp = Math.max(64, Math.min(120, W / 9)),
      g = 6,
      sT = 20,
      sB = sT + 4 * g,
      tT = H * 0.5,
      tg = (H - tT - 14) / 5;
    c.strokeStyle = '#33333f';
    c.lineWidth = 1;
    for (let i = 0; i < 5; i++) ln(c, 0, sT + i * g, W, sT + i * g);
    for (let k = 1; k <= 6; k++) {
      c.strokeStyle = COL[k];
      c.globalAlpha = 0.35;
      ln(c, 0, tT + (k - 1) * tg, W, tT + (k - 1) * tg);
      c.globalAlpha = 1;
    }
    c.fillStyle = '#6d6d7a';
    c.font = '700 12px Inter,sans-serif';
    c.fillText('T', 8, tT + tg * 1.6);
    c.fillText('A', 8, tT + tg * 2.6);
    c.fillText('B', 8, tT + tg * 3.6);
    for (let k = 0; k * 4 < lesson.notes.length + 4; k++) {
      const x = hx + (k * 4 - 0.5 - b) * pp;
      if (x > 20 && x < W) {
        c.strokeStyle = '#33333f';
        ln(c, x, sT, x, sB);
        ln(c, x, tT, x, tT + 5 * tg);
      }
    }
    for (const n of lesson.notes) {
      const x = hx + (n.b - b) * pp;
      if (x < -20 || x > W + 20) continue;
      const [L, acc] = DIA[(n.m + 12) % 12],
        dn = (Math.floor((n.m + 12) / 12) - 1) * 7 + L,
        y = sB - ((dn - 30) * g) / 2;
      const good = n.res === 'perfect' || n.res === 'ok',
        miss = n.res === 'miss';
      c.strokeStyle = '#4a4a58';
      for (let q = 28; q >= dn; q -= 2) {
        const ly = sB - ((q - 30) * g) / 2;
        ln(c, x - 9, ly, x + 9, ly);
      }
      for (let q = 40; q <= dn; q += 2) {
        const ly = sB - ((q - 30) * g) / 2;
        ln(c, x - 9, ly, x + 9, ly);
      }
      c.fillStyle = miss ? '#44444f' : good ? COL[n.s] : '#f2f2f6';
      c.beginPath();
      c.ellipse(x, y, 5, 3.8, -0.35, 0, 7);
      c.fill();
      c.strokeStyle = c.fillStyle;
      c.lineWidth = 1.3;
      ln(c, x + 4.5, y, x + 4.5, y - 22);
      if (acc) {
        c.font = '700 12px Inter';
        c.fillText('#', x - 15, y + 4);
      }
      const gem = (s2, lab) => {
        const ty = tT + (s2 - 1) * tg;
        c.fillStyle = miss ? '#2a2a33' : COL[s2];
        c.beginPath();
        c.arc(x, ty, 10.5, 0, 7);
        c.fill();
        if (good) {
          c.strokeStyle = '#fff';
          c.lineWidth = 2.5;
          c.stroke();
        }
        c.font = `800 ${String(lab).length > 2 ? 9 : String(lab).length > 1 ? 11 : 13}px Inter,sans-serif`;
        c.textAlign = 'center';
        c.fillStyle = miss ? '#6d6d7a' : '#0b0b0f';
        c.fillText(lab, x, ty + 4.5);
        c.textAlign = 'left';
      };
      gem(n.s, n.shape ? n.f : n.lab);
      if (n.shape) {
        n.shape.forEach(([s2, f2]) => gem(s2, f2));
        c.fillStyle = '#d5d5de';
        c.font = '700 11px Inter,sans-serif';
        c.textAlign = 'center';
        c.fillText(n.lab, x, tT - 6);
        c.textAlign = 'left';
      }
    }
    const gl = c.createLinearGradient(hx - 24, 0, hx + 24, 0);
    gl.addColorStop(0, 'rgba(255,77,45,0)');
    gl.addColorStop(0.5, 'rgba(255,77,45,.22)');
    gl.addColorStop(1, 'rgba(255,77,45,0)');
    c.fillStyle = gl;
    c.fillRect(hx - 24, 0, 48, H);
    c.strokeStyle = '#ff4d2d';
    c.lineWidth = 2.5;
    ln(c, hx, 4, hx, H - 4);
    if (run && !run.wait && b < 0) {
      c.fillStyle = 'rgba(13,13,18,.7)';
      c.fillRect(0, 0, W, H);
      c.fillStyle = '#fff';
      c.font = '800 64px "Inter Tight",sans-serif';
      c.textAlign = 'center';
      c.fillText(String(Math.ceil(-b)), W / 2, H / 2 + 22);
      c.textAlign = 'left';
    }
  }

  /* ---------- práctica ---------- */
  const COUNT = 4;
  let mode = 'mic',
    pace = 'wait';
  const beat = () => ((ac.currentTime - run.start) * run.bpm) / 60 - COUNT;
  function fb(t, c) {
    const e = $('#fbk');
    e.textContent = t;
    e.className = c || '';
  }
  const ICOPLAY = '<path d="M7 4.5v15l13-7.5Z" fill="#fff"/>',
    ICOSTOP = '<rect x="6" y="6" width="12" height="12" rx="2" fill="#fff"/>';
  let starting = false;
  async function start(m) {
    if (starting) return;
    starting = true;
    try {
      stop();
      stopNarr();
      if (tunerOn) await setTuner(false, true);
      audio();
      if (!lesson.notes.length) return;
      if (m === 'mic') {
        const ok = await getMic();
        if (!ok) {
          fb('Sin micrófono: usa la guitarra de pantalla', 'miss');
          setMode('virt');
          return;
        }
      }
      lesson.notes.forEach((n) => {
        n.res = null;
        n.hits = 0;
      });
      if (m !== 'demo' && pace === 'wait') {
        run = {
          mode: m,
          wait: true,
          idx: 0,
          vb: lesson.notes[0].b - 1.5,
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
        fb(`Toca: ${where(lesson.notes[0])}`, '');
        return;
      }
      const bpm = +$('#bpm').value,
        spb = 60 / bpm,
        t0 = ac.currentTime + 0.2,
        last = lesson.notes[lesson.notes.length - 1].b;
      const gb = ac.createGain(),
        tb = ac.createGain();
      gb.connect(gtr);
      tb.connect(master);
      run = { mode: m, bpm, start: t0, end: last + 1.6, gb, tb };
      for (let i = 0; i <= COUNT + last; i++) tick(t0 + i * spb, i % 4 === 0, tb);
      if (m === 'demo')
        lesson.notes.forEach((n) => {
          const tt = t0 + (n.b + COUNT) * spb;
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
  const where = (n) =>
    (n.shape ? n.lab + ' · ' : '') +
    `${SN[n.s]}, ${n.f ? 'traste ' + n.f : 'al aire'}` +
    (n.bend ? ' con bend de un tono' : '');
  const matchM = (n, m) =>
    m === n.m || (n.shape && n.shape.some(([s2, f2]) => BASE[s2] + f2 === m));
  function ui() {
    const r = run && run.mode,
      practice = r && r !== 'demo';
    $('#playIco').innerHTML = practice ? ICOSTOP : ICOPLAY;
    $('#play').setAttribute('aria-label', practice ? 'Detener' : 'Empezar');
    $('#demo').textContent = r === 'demo' ? '■ Detener ejemplo' : '▶ Escuchar ejemplo';
    $('#bpm').disabled = !!r;
    $$('[data-nav]').forEach((b) => (b.disabled = !!practice));
    $('#mMic').disabled =
      $('#mVirt').disabled =
      $('#pWait').disabled =
      $('#pTempo').disabled =
        !!practice;
  }
  function stop() {
    if (!run) return;
    const now = ac.currentTime;
    [run.gb, run.tb].forEach((g) => {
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
    run = null;
    heard = -1;
    $('#pLvlW').hidden = true;
    ui();
  }
  function judge(n, db, lat) {
    if (lat) db -= (0.07 * run.bpm) / 60;
    const s = (Math.abs(db) * 60) / run.bpm;
    n.res = s < 0.12 ? 'perfect' : 'ok';
    bursts.push({ x: G.px(n.f), y: G.sy(n.s), c: COL[n.s], t: performance.now() / 1000 });
    fb(
      n.res === 'perfect' ? '¡Perfecto!' : db < 0 ? 'Bien, un poco antes' : 'Bien, un poco tarde',
      n.res
    );
  }
  function judgeIn(m, fromMic) {
    const b = beat(),
      wb = (0.3 * run.bpm) / 60;
    const n = lesson.notes
      .filter((n) => !n.res && Math.abs(n.b - b) <= wb)
      .sort((a, c) => Math.abs(a.b - b) - Math.abs(c.b - b))[0];
    if (!n) {
      if (!fromMic) fb('Todavía no: espera el círculo', 'ok');
      return;
    }
    const d = m - n.m,
      okp = fromMic
        ? Math.abs(d) < 0.6 || Math.abs(d - 12) < 0.6 || (n.oct && Math.abs(d + 12) < 0.6)
        : matchM(n, m);
    if (okp) {
      if (!fromMic || ++n.hits >= 2) judge(n, b - n.b, fromMic);
    } else if (!fromMic)
      fb(`Esa es ${nname(m)}: busca ${SN[n.s]}, ${n.f ? 'traste ' + n.f : 'al aire'}`, 'miss');
  }
  let fc = 0;
  function advance() {
    const n = lesson.notes[run.idx];
    n.res = run.firstTry ? 'perfect' : 'ok';
    bursts.push({ x: G.px(n.f), y: G.sy(n.s), c: COL[n.s], t: performance.now() / 1000 });
    run.idx++;
    run.armed = false;
    run.peak = mic ? mic.rms : 0;
    run.lastM = n.m;
    run.okc = 0;
    run.badc = 0;
    run.badCounted = false;
    run.firstTry = true;
    if (run.idx >= lesson.notes.length) {
      finish();
      return;
    }
    const nx = lesson.notes[run.idx];
    fb(`${n.res === 'perfect' ? '¡Bien!' : '¡Eso es!'} Ahora: ${where(nx)}`, 'perfect');
  }
  function wrong(m) {
    const n = lesson.notes[run.idx];
    if (!run.badCounted) {
      run.wrongs++;
      run.firstTry = false;
      run.badCounted = true;
    }
    fb(`Eso fue ${nname(m)}. Busca ${nname(n.m)}: ${where(n)}`, 'miss');
  }
  function stepWait() {
    const n = lesson.notes[run.idx];
    if (run.mode === 'mic' && fc % 2 === 0) {
      heard = hear();
      $('#pLvl').style.width = Math.min(100, mic.rms * 900) + '%';
      if (heard > 0) {
        const d = heard - n.m,
          ok = Math.abs(d) < 0.6 || Math.abs(d - 12) < 0.6 || (n.oct && Math.abs(d + 12) < 0.6);
        if (!run.armed) {
          if (mic.rms < run.peak * 0.45 || Math.abs(heard - run.lastM) > 0.6) run.armed = true;
          run.peak = Math.max(run.peak, mic.rms);
        }
        $('#heard').textContent = `Escucho: ${nname(Math.round(heard))} · Toca: ${where(n)}`;
        if (run.armed && ok) {
          run.badc = 0;
          if (++run.okc >= 3) advance();
        } else {
          run.okc = 0;
          if (run.armed && !ok && Math.abs(heard - run.lastM) > 0.6 && ++run.badc >= 8) {
            wrong(Math.round(heard));
            run.badc = -30;
          }
        }
      } else {
        run.okc = 0;
        if (mic.rms < 0.004) {
          run.armed = true;
          run.badCounted = false;
        }
        $('#heard').textContent = `Escuchando… Toca: ${where(n)}`;
      }
    }
    if (!run) return null;
    const cur = lesson.notes[Math.min(run.idx, lesson.notes.length - 1)];
    run.vb += (cur.b - run.vb) * 0.12;
    camT = focus(lesson.notes.slice(run.idx, run.idx + 3).map((q) => q.f));
    return run.vb;
  }
  function stepRun() {
    if (run.wait) return stepWait();
    const b = beat();
    if (run.mode === 'mic' && fc % 2 === 0) {
      heard = hear();
      const nx = lesson.notes.find((n) => !n.res);
      $('#heard').textContent =
        (heard > 0 ? `Escucho: ${nname(Math.round(heard))}` : 'Escuchando…') +
        (nx && b > -1 ? ` · Toca: ${SN[nx.s]}, ${nx.f ? 'traste ' + nx.f : 'al aire'}` : '');
      if (heard > 0) judgeIn(heard, true);
    }
    if (run.mode !== 'demo') {
      const wb = (0.3 * run.bpm) / 60;
      for (const n of lesson.notes)
        if (!n.res && b > n.b + wb) {
          n.res = 'miss';
          bursts.push({ x: G.px(n.f), y: G.sy(n.s), miss: 1, t: performance.now() / 1000 });
          fb('Se te pasó esa nota', 'miss');
        }
    }
    const up = lesson.notes.filter((n) => n.b >= b - 0.5 && n.b <= b + 2.5).map((n) => n.f);
    if (up.length) camT = focus(up);
    if (b > run.end) finish();
    return b;
  }
  function finish() {
    const m = run.mode,
      wasWait = !!run.wait,
      secs = Math.round((performance.now() - (run.t0 || 0)) / 1000);
    stop();
    if (m === 'demo') {
      fb('Así suena. ¡Ahora tú!', '');
      return;
    }
    const ns = lesson.notes,
      hits = ns.filter((n) => n.res === 'perfect' || n.res === 'ok').length,
      perf = ns.filter((n) => n.res === 'perfect').length,
      acc = Math.round(((wasWait ? perf : hits) / ns.length) * 100),
      pass = acc >= 70;
    const xp = hits * 5 + (pass ? 25 : 0);
    st.xp += xp;
    let nd = false;
    if (pass) {
      st.done[lesson.id] = true;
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
    $('#songsH').hidden = !lesson.songs.length;
    $('#songs').innerHTML = lesson.songs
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
  function setNextBtn() {
    const i = ORDER.indexOf(lesson.id),
      nx = ORDER[i + 1];
    $('#mNext').hidden = !nx;
    if (nx) $('#mNext').textContent = 'Siguiente: ' + LESSONS[nx].title;
  }
  function completeTheory() {
    if (!st.done[lesson.id]) {
      st.done[lesson.id] = true;
      st.xp += 20;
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
    $('#mTitle').textContent = lesson.title;
    $('#rHits').textContent = lesson.steps.length + ' pasos';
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
  function openModal() {
    $('#modal').hidden = false;
    ($('#again').hidden ? $('#mNext') : $('#again')).focus();
  }
  function closeModal() {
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
    const nx = ORDER[ORDER.indexOf(lesson.id) + 1];
    if (nx) go('leccion-' + nx);
  });
  $('#doneBtn').addEventListener('click', () => {
    stopNarr();
    completeTheory();
  });
  function setMode(m) {
    mode = m;
    $('#mMic').setAttribute('aria-pressed', m === 'mic');
    $('#mVirt').setAttribute('aria-pressed', m === 'virt');
  }
  function setPace(p) {
    pace = p;
    $('#pWait').setAttribute('aria-pressed', p === 'wait');
    $('#pTempo').setAttribute('aria-pressed', p === 'tempo');
  }
  $('#pWait').addEventListener('click', () => setPace('wait'));
  $('#pTempo').addEventListener('click', () => setPace('tempo'));
  $('#mMic').addEventListener('click', () => {
    setMode('mic');
    getMic();
  });
  $('#mVirt').addEventListener('click', () => setMode('virt'));
  $('#play').addEventListener('click', () => {
    if (run && run.mode !== 'demo') {
      stop();
      fb('Detenido. Pulsa el botón naranja para volver a empezar', '');
    } else start(mode);
  });
  $('#demo').addEventListener('click', () => {
    if (run && run.mode === 'demo') {
      stop();
      fb('Ejemplo detenido', '');
    } else start('demo');
  });
  $('#bpm').addEventListener('input', (e) => ($('#bpmV').textContent = e.target.value + ' BPM'));
  $('#vol').addEventListener('input', (e) => {
    vol = +e.target.value;
    setVol();
  });
  function setCh(c) {
    crunch = c;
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
  function setFig(a) {
    a = a || [];
    $$('#figbox [data-h]').forEach((e) => e.classList.toggle('on', a.includes(+e.dataset.h)));
    $$('#figbox [data-b]').forEach((e) => e.classList.toggle('on', a.includes(+e.dataset.b)));
    $$('#figbox [data-lg]').forEach((e) => e.classList.toggle('on', a.includes(+e.dataset.lg)));
    $('#figbox').classList.toggle('dim', a.length > 0);
  }
  function showStep(i) {
    teach = i >= 0 ? lesson.steps[i][1] : null;
    setFig(teach && teach.fig);
    $$('#steps li').forEach((l, j) => l.classList.toggle('on', j === i));
    if (teach && teach.p) camT = focus(teach.p.map((p) => p[1]));
    else if (teach && teach.s) camT = 0;
  }
  let narr = null;
  function narrate() {
    stopNarr();
    const steps = lesson.steps,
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
          lesson.notes.length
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
  function stopNarr() {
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
    stop();
    narrate();
  });
  $('#hush').addEventListener('click', stopNarr);
  function selectLesson(id, auto) {
    stop();
    stopNarr();
    teach = null;
    lesson = LESSONS[id];
    const lv = LEVELS[lesson.level],
      has = lesson.notes.length > 0;
    $('#lMeta').innerHTML =
      `<span class="pill" style="background:linear-gradient(135deg,${lv.c[0]},${lv.c[1]})">Nivel ${lesson.level} · ${lv.t}</span><span>${lesson.kind === 'teoria' ? 'Teoría' : 'Ejercicio'}</span><span>${lesson.dur}</span>${st.done[id] ? '<span class="okp">✓ Completada</span>' : ''}`;
    $('#lTitle').textContent = lesson.title;
    $('#lGoal').textContent = lesson.goal;
    $('#yt').href = 'https://www.youtube.com/results?search_query=' + lesson.yt;
    $('#lAction').hidden = !lesson.action;
    if (lesson.action) {
      $('#lAction').textContent = lesson.action.label;
      $('#lAction').href = lesson.action.href;
    }
    const fb2 = $('#figbox');
    fb2.hidden = !lesson.fig;
    if (lesson.fig) {
      fb2.innerHTML =
        FIGS[lesson.fig]() +
        `<ol class="legend">${LEGEND[lesson.fig].map((t, i) => `<li data-lg="${i + 1}" tabindex="0"><b>${i + 1}</b>${t}</li>`).join('')}</ol>`;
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
    $('#main').classList.toggle('figfirst', !!lesson.fig);
    $('#app').classList.toggle('noex', !has);
    $('#theoryBox').hidden = has;
    $('#steps').innerHTML = lesson.steps
      .map(([t], i) => `<li tabindex="0"><span>${i + 1}</span>${t}</li>`)
      .join('');
    $$('#steps li').forEach((l, i) => {
      const go = () => {
        audio();
        stopNarr();
        stop();
        showStep(i);
        const p = lesson.steps[i][1];
        if (p.p && p.p.length < 4)
          p.p.forEach(([s, f], k) => pluck(s, f, ac.currentTime + k * 0.35));
        if (p.s) p.s.forEach((s, k) => pluck(s, 0, ac.currentTime + k * 0.3));
      };
      l.addEventListener('click', go);
      l.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') go();
      });
    });
    if (lesson.bpm) {
      $('#bpm').value = lesson.bpm;
      $('#bpmV').textContent = lesson.bpm + ' BPM';
    }
    fb(
      has
        ? 'Pulsa el botón naranja para empezar'
        : 'Lección teórica: escucha la explicación y explora el mástil',
      ''
    );
    $('#heard').textContent = '';
    if (G.W) camT = focus(lesson.notes.map((n) => n.f));
    renderNav();
    lastNx = undefined;
    $('#crLevel').textContent = 'Nivel ' + lesson.level + ' · ' + lv.t;
    $('#crLevel').href = '#nivel-' + lesson.level;
    $('#crLesson').textContent = lesson.title;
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
    document.title = lesson.title + ' · PúaLibre';
    if (auto) {
      audio();
      setTimeout(narrate, auto === 2 ? 900 : 150);
    }
  }
  let lastNx,
    lastCnt = -1;
  function updateLive() {
    const ns = lesson.notes;
    if (!ns.length) return;
    const nx =
      run && run.mode !== 'demo' ? (run.wait ? ns[run.idx] : ns.find((n) => !n.res)) : ns[0];
    const cnt = ns.filter((n) => n.res).length;
    if (nx !== lastNx) {
      lastNx = nx;
      if (nx) {
        const d = $('#nxDot');
        d.textContent = nx.shape ? nx.lab : nx.lab;
        d.style.background = COL[nx.s];
        $('#nxTxt').textContent = where(nx);
        $('#nxName').textContent = nx.shape
          ? 'Power chord · suena ' + nname(nx.m)
          : 'Suena ' + nname(nx.m);
        $('#nxK').textContent = run && run.mode !== 'demo' ? 'Toca ahora' : 'Primera nota';
      }
    }
    if (cnt !== lastCnt) {
      lastCnt = cnt;
      $('#pgTxt').textContent = `${cnt} / ${ns.length}`;
      $('#pgBar').style.width = (cnt / ns.length) * 100 + '%';
    }
  }

  /* ---------- afinador ---------- */
  let tunerOn = false,
    tSm = -1;
  $('#ticks').innerHTML = Array.from({ length: 21 }, (_, i) => {
    const a = ((-60 + i * 6) * Math.PI) / 180,
      r1 = i % 5 ? 196 : 186,
      x1 = 260 + Math.sin(a) * r1,
      y1 = 270 - Math.cos(a) * r1,
      x2 = 260 + Math.sin(a) * 204,
      y2 = 270 - Math.cos(a) * 204;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-opacity="${i % 5 ? 0.35 : 0.8}" stroke-width="${i % 5 ? 2 : 3}"/>`;
  }).join('');
  async function setTuner(on, quiet) {
    let failed = false;
    if (on) {
      stop();
      $('#tInfo').textContent = 'Pidiendo permiso para usar el micrófono…';
      const m = await getMic();
      if (!m) {
        on = false;
        failed = true;
      }
    }
    tunerOn = on;
    $('#tunerBtn').textContent = on ? 'Apagar afinador' : 'Encender afinador';
    if (on) $('#tInfo').textContent = 'Micrófono encendido. Toca una cuerda al aire…';
    if (!on) {
      if (view !== 'lesson') releaseMic();
      $('#needle').style.transform = 'rotate(0deg)';
      $('#tNote').textContent = '–';
      $('#tLvl').style.width = '0';
      if (!failed && !quiet)
        $('#tInfo').textContent = 'Afinador apagado. Pulsa el botón para encenderlo';
    }
  }
  $('#tunerBtn').addEventListener('click', () => setTuner(!tunerOn));
  const OPEN = {
    40: '6ª cuerda (Mi)',
    45: '5ª cuerda (La)',
    50: '4ª cuerda (Re)',
    55: '3ª cuerda (Sol)',
    59: '2ª cuerda (Si)',
    64: '1ª cuerda (Mi)',
  };
  function stepTuner() {
    const h = hear();
    $('#tLvl').style.width = Math.min(100, mic.rms * 900) + '%';
    if (h < 0) {
      $('#tInfo').textContent =
        mic.rms > 0.005
          ? 'Escucho sonido, pero no una nota clara. Toca una sola cuerda'
          : 'Toca una cuerda al aire… (si la barra no se mueve, el micrófono no te escucha)';
      return;
    }
    tSm = tSm < 0 || Math.abs(tSm - h) > 0.7 ? h : tSm * 0.8 + h * 0.2;
    const r = Math.round(tSm),
      c = Math.round((tSm - r) * 100);
    $('#tNote').textContent = nname(r);
    $('#needle').style.transform = `rotate(${Math.max(-60, Math.min(60, c * 1.2))}deg)`;
    $('#tInfo').textContent =
      (Math.abs(c) <= 5
        ? '¡Afinada!'
        : c < 0
          ? `${-c} cents bajo: sube la tensión`
          : `${c} cents alto: baja la tensión`) + (OPEN[r] ? ' · ' + OPEN[r] : '');
  }

  /* ---------- nav ---------- */
  let view = 'home';
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40 || view !== 'home');
  addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a[href^="#leccion-"]');
      if (a) pendingAuto = true;
    },
    true
  );
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || 'inicio';
    let v = 'home',
      arg = null,
      m;
    if ((m = h.match(/^nivel-(\d)$/)) && LEVELS[+m[1]]) {
      v = 'level';
      arg = +m[1];
    } else if ((m = h.match(/^leccion-([a-z]+)$/)) && LESSONS[m[1]]) {
      v = 'lesson';
      arg = m[1];
    } else if (h === 'racha') v = 'racha';
    else if (h === 'afinador') v = 'afinador';
    if (v !== 'lesson') {
      stop();
      stopNarr();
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

  /* ---------- bucle ---------- */
  function frame() {
    fc++;
    const now = ac ? ac.currentTime : 0;
    while (events.length && ac && events[0].t <= now) {
      const e = events.shift();
      vib[e.s] = { t: e.t, f: e.f };
      if (e.f > 0) press[e.s] = { t: e.t, f: e.f };
      if (window.__g3pluck) window.__g3pluck(e.s);
    }
    let b = null;
    if (run) b = stepRun();
    else if (tunerOn && fc % 2 === 0) stepTuner();
    if (!run && mouse.in && mouse.type === 'mouse' && !(teach && teach.p) && G.W) {
      const r = Math.max(0, Math.min(1, (mouse.x - G.W * 0.12) / (G.W * 0.76)));
      camT = r * (G.len - G.W);
    }
    cam += (camT - cam) * 0.1;
    if (Math.abs(camT - cam) < 0.3) cam = camT;
    drawNeck(now, b);
    if (lesson.notes.length) {
      drawStrip(b == null ? -1.5 : b);
      updateLive();
    }
    requestAnimationFrame(frame);
  }
  window.PL = { pluck, audio, COL };
  if (innerWidth < 1000) $('#navD').open = false;
  renderRail();
  renderStats();
  lesson = LESSONS[nextUndone()];
  route();
  build();
  sizeStrip();
  requestAnimationFrame(frame);
}
