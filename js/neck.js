import { audio, bursts, mic, pluck, press, vib } from './audio.js';
import { BASE, COL, FRETS as FR, STRING_NAMES as SN, noteName as nname } from './config.js';
import { $ } from './dom.js';
import { advance, judgeIn, matchM, wrong } from './practice.js';
import { inScale } from './scale.js';
import { S } from './state.js';

/* ---------- mástil 2D ---------- */
export const cv = $('#neck'),
  cx = cv.getContext('2d');
export let G = {},
  stat = null,
  cam = 0,
  camT = 0,
  hover = null,
  mouse = { in: false, x: 0, y: 0, type: 'mouse' },
  touched = false;
export function rng(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function geo() {
  const W = cv.clientWidth,
    H = cv.clientHeight,
    // En pantallas estrechas (móvil) la cabeza se encoge y los trastes son algo más
    // cortos, para ver un traste más; desde 600 px todo queda como siempre.
    narrow = W < 600,
    f1 = Math.max(narrow ? 78 : 95, Math.min(170, W / 7.5)),
    L = f1 / (1 - Math.pow(2, -1 / 12)),
    nut = narrow ? 92 : 150,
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
export function build() {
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
  const k = nut / 150; // escala de la cabeza (1 en escritorio)
  const hs = g.createLinearGradient(0, Y0 - 30, 0, Y1 + 30);
  hs.addColorStop(0, '#e2bf86');
  hs.addColorStop(1, '#b8904f');
  g.fillStyle = hs;
  g.beginPath();
  g.moveTo(nut, Y0 - 2);
  g.lineTo(18 * k, Y0 - 26);
  g.quadraticCurveTo(4 * k, H / 2, 18 * k, Y1 + 26);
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
  [3, 2, 1].forEach((s, i) => peg((40 + i * 34) * k, Y0 - 10, s));
  [4, 5, 6].forEach((s, i) => peg((40 + i * 34) * k, Y1 + 10, s));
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
  setCamTarget(Math.min(camT, Math.max(0, len - W)));
}
export const clampCam = (x) => Math.max(0, Math.min(G.len - G.W, x));
/** Mueve la vista del mástil hacia una posición (en píxeles del mástil completo). */
export function setCamTarget(x) {
  camT = x;
}
/** Acerca la vista a su destino poco a poco; se llama en cada fotograma. */
export function updateCamera() {
  cam += (camT - cam) * 0.1;
  if (Math.abs(camT - cam) < 0.3) cam = camT;
}
export function focusFrets(fs) {
  if (!fs.length) return 0;
  const xs = fs.map(G.px),
    a = Math.min(...xs),
    b = Math.max(...xs);
  return clampCam((a + b) / 2 - G.W / 2);
}
export function hit(mx, my) {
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
export function strY(s, x, now) {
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
export function arrowUp(x, y) {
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
export function ring(x, y, r, c, a, w) {
  cx.globalAlpha = a;
  cx.strokeStyle = c;
  cx.lineWidth = w;
  cx.beginPath();
  cx.arc(x, y, r, 0, 7);
  cx.stroke();
  cx.globalAlpha = 1;
}
export function dot(x, y, r, c, label, a) {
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
export function drawNeck(now, b) {
  const { W, H } = G;
  if (!stat || !W) return;
  const d = stat.width / G.len;
  cx.clearRect(0, 0, W, H);
  cx.drawImage(stat, cam * d, 0, W * d, stat.height, 0, 0, W, H);
  cx.save();
  cx.translate(-cam, 0);
  const t = performance.now() / 1000;
  if (S.teach && S.teach.s)
    S.teach.s.forEach((s) => {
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
  if (S.jamOn) {
    // Mapa de la escala de blues en la caja 1 de la tonalidad; la tónica, más marcada.
    const { pc, box } = S.jamKey;
    for (let s = 1; s <= 6; s++)
      for (let f = Math.max(0, box - 1); f <= box + 4; f++) {
        const m = BASE[s] + f;
        if (!inScale(m, pc)) continue;
        const root = (m - pc) % 12 === 0,
          blue = (m - pc) % 12 === 6;
        dot(
          G.px(f),
          G.sy(s),
          root ? 12 : 10,
          blue ? '#7b61ff' : COL[s],
          nname(m).replace(/\d+$/, ''),
          root ? 1 : 0.85
        );
      }
  } else if (!S.run && !S.lesson.ear) {
    const seen = {};
    S.lesson.notes.forEach((n) => {
      [[n.s, n.f, n.shape ? n.f : n.lab]]
        .concat(n.shape || [], n.hold || [])
        .forEach(([s, f, l]) => {
          const k = s + ':' + f;
          if (seen[k]) return;
          seen[k] = 1;
          dot(G.px(f), G.sy(s), 11, COL[s], l == null ? f : l, 0.3);
        });
    });
  }
  if (S.teach && S.teach.p)
    S.teach.p.forEach(([s, f], i) => {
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
  if (S.lesson.ear) {
    // Oído: no se muestra la nota, solo la zona donde buscarla.
    const n = S.lesson.notes[S.run && S.run.wait ? S.run.idx : 0];
    if (n) {
      const [a, z] = n.ear.range;
      for (let f = a; f <= z; f++) dot(G.px(f), G.sy(n.s), 8, COL[n.s], null, 0.3);
      if (n.ear.before)
        n.ear.before.forEach(([s2, f2]) => dot(G.px(f2), G.sy(s2), 11, COL[s2], 'R', 0.85));
    }
  } else if (S.run && S.run.wait) {
    for (let k = S.run.idx + 2; k >= S.run.idx; k--) {
      const n = S.lesson.notes[k];
      if (!n) continue;
      const x = G.px(n.f),
        y = G.sy(n.s);
      const a = k === S.run.idx ? 1 : k === S.run.idx + 1 ? 0.45 : 0.22;
      if (n.hold && k === S.run.idx)
        n.hold.forEach(([s2, f2]) => dot(G.px(f2), G.sy(s2), 9, COL[s2], f2, 0.5));
      if (n.shape)
        n.shape.forEach(([s2, f2]) =>
          dot(G.px(f2), G.sy(s2), k === S.run.idx ? 12 : 10, COL[s2], f2, a)
        );
      if (k === S.run.idx) {
        ring(x, y, 18 + 4 * Math.sin(t * 6), COL[n.s], 0.95, 3);
        ring(x, y, 28 + 6 * Math.sin(t * 6), COL[n.s], 0.35, 2);
        dot(x, y, 13, COL[n.s], n.shape ? n.f : n.lab);
        if (n.bend) arrowUp(x, y);
      } else dot(x, y, 11, COL[n.s], n.shape ? n.f : n.lab, a);
    }
  } else if (S.run && b != null) {
    for (const n of S.lesson.notes) {
      if (n.res) continue;
      const dt = n.b - b;
      if (dt > 3.2 || dt < -0.6) continue;
      const x = G.px(n.f),
        y = G.sy(n.s),
        a = Math.max(0.15, 1 - dt / 3.2);
      if (dt > 0) ring(x, y, 12 + dt * 26, COL[n.s], a, 3);
      if (n.hold) n.hold.forEach(([s2, f2]) => dot(G.px(f2), G.sy(s2), 8, COL[s2], f2, a * 0.45));
      if (n.shape) n.shape.forEach(([s2, f2]) => dot(G.px(f2), G.sy(s2), 11, COL[s2], f2, a));
      dot(x, y, 12, COL[n.s], n.shape ? n.f : n.lab, a);
    }
  }
  if (S.heard > 0 && mic && S.run) {
    const m = Math.round(S.heard),
      tg = S.lesson.notes.find((n) => !n.res);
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
  if (kbd.on && document.activeElement === cv) {
    const x = G.px(kbd.f),
      y = G.sy(kbd.s);
    cx.setLineDash([4, 3]);
    ring(x, y, 17, '#fff', 1, 2.5);
    cx.setLineDash([]);
    if (!hover) dot(x, y, 11, COL[kbd.s], kbd.f, 0.95);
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
export let dragging = null;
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
/* Teclado: flechas eligen cuerda y traste, Espacio o Intro tocan, AvPág/RePág desplazan la vista. */
export const kbd = { s: 6, f: 0, on: false };
const live = $('#neckLive');
function announce() {
  const m = BASE[kbd.s] + kbd.f;
  if (live)
    live.textContent = `${SN[kbd.s]}, ${kbd.f ? 'traste ' + kbd.f : 'al aire'}: ${nname(m)}`;
}
function followCursor() {
  const x = G.px(kbd.f);
  if (x < camT + 60 || x > camT + G.W - 60) setCamTarget(clampCam(x - G.W / 2));
}
cv.addEventListener('focus', () => {
  kbd.on = true;
  announce();
});
cv.addEventListener('blur', () => {
  kbd.on = false;
});
cv.addEventListener('keydown', (e) => {
  const k = e.key;
  let moved = true;
  if (k === 'ArrowRight') kbd.f = Math.min(FR, kbd.f + 1);
  else if (k === 'ArrowLeft') kbd.f = Math.max(0, kbd.f - 1);
  else if (k === 'ArrowUp') kbd.s = Math.max(1, kbd.s - 1);
  else if (k === 'ArrowDown') kbd.s = Math.min(6, kbd.s + 1);
  else if (k === 'Home') kbd.f = 0;
  else if (k === 'End') kbd.f = FR;
  else if (k === 'PageDown') {
    setCamTarget(clampCam(camT + G.W * 0.6));
    moved = false;
  } else if (k === 'PageUp') {
    setCamTarget(clampCam(camT - G.W * 0.6));
    moved = false;
  } else if (k === ' ' || k === 'Enter') {
    audio();
    play(kbd.s, kbd.f);
    moved = false;
  } else if (/^[1-6]$/.test(k)) {
    audio();
    play(+k, kbd.f);
    kbd.s = +k;
  } else return;
  e.preventDefault();
  kbd.on = true;
  if (moved) {
    followCursor();
    announce();
  }
});
export function play(s, f) {
  pluck(s, f);
  if (S.run && S.run.mode === 'virt') {
    if (S.run.wait) {
      const n = S.lesson.notes[S.run.idx],
        m = BASE[s] + f,
        now = performance.now() / 1000;
      // Un rasgueo arrastrado toca varias cuerdas: solo cuenta la primera.
      if (now - (S.run.lastHit || 0) < 0.18) return;
      if (n.strum) S.run.lastHit = now;
      if (matchM(n, m)) advance();
      else wrong(m);
    } else judgeIn(BASE[s] + f, false);
  }
}
$('#hint').textContent = matchMedia('(hover:hover)').matches
  ? 'Ratón: recorre y haz clic para tocar, arrastra en vertical para rasguear · Teclado: flechas para elegir, Espacio para tocar, 1–6 toca esa cuerda'
  : 'Desliza a los lados para recorrer el mástil · toca una cuerda para oírla';
