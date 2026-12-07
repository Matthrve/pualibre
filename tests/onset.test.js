import { describe, expect, it } from 'vitest';
import { createOnsetDetector } from '../js/onset.js';

/** Lecturas cada 1/30 s: dos rasgueos con decaimiento, como suena una guitarra. */
const DT = 1 / 30;
function strums(
  times,
  { peak = 0.12, decay = 2.5, floor = 0.001, total = 3, rampFrames = 1 } = {}
) {
  const starts = times.map((s) => Math.round(s / DT));
  const out = [];
  for (let i = 0; i * DT < total; i++) {
    let v = floor;
    for (const s0 of starts) {
      if (i < s0) continue;
      const k = i - s0;
      const ramp = Math.min(1, (k + 1) / rampFrames);
      v = Math.max(v, peak * ramp * Math.exp(-k * DT * decay));
    }
    out.push([v, i * DT]);
  }
  return out;
}
const count = (seq, opts) => {
  const d = createOnsetDetector(opts);
  return seq.filter(([v, t]) => d.feed(v, t)).map(([, t]) => +t.toFixed(3));
};

describe('createOnsetDetector', () => {
  it('cuenta cada rasgueo una sola vez aunque el acorde siga sonando', () => {
    const hits = count(strums([0.5, 1.5]));
    expect(hits).toHaveLength(2);
    expect(Math.abs(hits[0] - 0.5)).toBeLessThan(0.05);
    expect(Math.abs(hits[1] - 1.5)).toBeLessThan(0.05);
  });
  it('detecta un golpe sobre otro que todavía suena fuerte', () => {
    expect(count(strums([0.5, 0.9], { decay: 1 }))).toHaveLength(2);
  });
  it('no pierde un ataque que tarda varias lecturas en subir', () => {
    expect(count(strums([0.5], { rampFrames: 3 }))).toHaveLength(1);
  });
  it('ignora el ruido de fondo', () => {
    const d = createOnsetDetector();
    let hits = 0;
    for (let i = 0; i < 300; i++) if (d.feed(0.002 + (i % 7) * 0.001, i * DT)) hits++;
    expect(hits).toBe(0);
  });
  it('no cuenta dos golpes más juntos que el tiempo mínimo', () => {
    const d = createOnsetDetector();
    expect(d.feed(0.001, 0)).toBe(false);
    expect(d.feed(0.1, 0.03)).toBe(true);
    expect(d.feed(0.001, 0.06)).toBe(false);
    expect(d.feed(0.2, 0.09)).toBe(false);
    expect(d.feed(0.001, 0.2)).toBe(false);
    expect(d.feed(0.2, 0.3)).toBe(true);
  });
  it('no cuenta como golpe un temblor pequeño del volumen', () => {
    const d = createOnsetDetector();
    d.feed(0.001, 0);
    d.feed(0.1, 0.03);
    let hits = 0;
    for (let i = 2; i < 60; i++) if (d.feed(0.1 * (1 + 0.1 * Math.sin(i)), i * 0.033)) hits++;
    expect(hits).toBe(0);
  });
  it('reset olvida lo anterior', () => {
    const d = createOnsetDetector();
    d.feed(0.1, 0);
    d.reset();
    expect(d.feed(0.1, 0.01)).toBe(true);
  });
});
