import { COL } from './config.js';
import { $ } from './dom.js';
import { build, cv } from './neck.js';
import { S } from './state.js';

/* ---------- tira de tablatura ---------- */
export const sc = $('#strip'),
  sx = sc.getContext('2d');
export function sizeStrip() {
  const r = sc.getBoundingClientRect();
  if (!r.width) return;
  const d = Math.min(2, window.devicePixelRatio || 1);
  sc.width = r.width * d;
  sc.height = r.height * d;
  sx.setTransform(d, 0, 0, d, 0, 0);
}
export const ro = new ResizeObserver(() => {
  build();
  sizeStrip();
});
ro.observe(cv);
ro.observe(sc);
export const DIA = {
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
export function ln(c, a, b, x, y) {
  c.beginPath();
  c.moveTo(a, b);
  c.lineTo(x, y);
  c.stroke();
}
/** Un rasgueo en la tira: flecha de color sobre las cuerdas que toca y el acorde encima. */
function drawStrum(c, n, x, sT, sB, tT, tg) {
  const good = n.res === 'perfect' || n.res === 'ok',
    miss = n.res === 'miss',
    up = n.strum === 'u',
    strings = [n.s, ...n.shape.map(([s]) => s)],
    lo = Math.max(...strings),
    hi = up ? Math.max(Math.min(...strings), lo - 3) : Math.min(...strings),
    y0 = tT + (hi - 1) * tg - 6,
    y1 = tT + (lo - 1) * tg + 6;
  c.strokeStyle = miss ? '#44444f' : good ? '#4fd97f' : up ? '#45a8ff' : '#ffa43a';
  c.lineWidth = good ? 5 : 4;
  c.lineCap = 'round';
  const [from, to] = up ? [y1, y0] : [y0, y1];
  ln(c, x, from, x, to);
  const d = up ? -1 : 1;
  ln(c, x, to, x - 7, to - d * 9);
  ln(c, x, to, x + 7, to - d * 9);
  c.lineCap = 'butt';
  c.fillStyle = miss ? '#6d6d7a' : '#d5d5de';
  c.font = '700 12px Inter,sans-serif';
  c.textAlign = 'center';
  c.fillText(n.chord, x, tT - 6);
  c.textAlign = 'left';
  // En el pentagrama, una barra de ritmo en lugar de la nota.
  c.fillStyle = c.strokeStyle;
  c.fillRect(x - 4, (sT + sB) / 2 - 4, 8, 8);
}
export function drawStrip(b) {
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
  for (let k = 0; k * 4 < S.lesson.notes.length + 4; k++) {
    const x = hx + (k * 4 - 0.5 - b) * pp;
    if (x > 20 && x < W) {
      c.strokeStyle = '#33333f';
      ln(c, x, sT, x, sB);
      ln(c, x, tT, x, tT + 5 * tg);
    }
  }
  for (const n of S.lesson.notes) {
    const x = hx + (n.b - b) * pp;
    if (x < -20 || x > W + 20) continue;
    if (n.strum) {
      drawStrum(c, n, x, sT, sB, tT, tg);
      continue;
    }
    const [L, acc] = DIA[(n.m + 12) % 12],
      dn = (Math.floor((n.m + 12) / 12) - 1) * 7 + L,
      y = sB - ((dn - 30) * g) / 2;
    const good = n.res === 'perfect' || n.res === 'ok',
      miss = n.res === 'miss';
    // En los ejercicios de oído la nota no se ve en el pentagrama hasta encontrarla.
    const hidden = n.ear && !n.res;
    if (!hidden) {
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
    gem(n.s, hidden ? '?' : n.shape ? n.f : n.lab);
    if (n.chord && !n.shape) {
      const i = S.lesson.notes.indexOf(n),
        prev = S.lesson.notes[i - 1];
      if (!prev || prev.chord !== n.chord || n.b % 4 === 0) {
        c.fillStyle = '#d5d5de';
        c.font = '700 12px Inter,sans-serif';
        c.fillText(n.chord, x - 6, 13);
      }
    }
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
  if (S.run && !S.run.wait && b < 0) {
    c.fillStyle = 'rgba(13,13,18,.7)';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#fff';
    c.font = '800 64px "Inter Tight",sans-serif';
    c.textAlign = 'center';
    c.fillText(String(Math.ceil(-b)), W / 2, H / 2 + 22);
    c.textAlign = 'left';
  }
}
