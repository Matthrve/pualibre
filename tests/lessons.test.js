import { describe, expect, it } from 'vitest';
import { FIGS, LEGEND, LESSONS, LEVELS, ORDER } from '../js/catalog.js';
import { BASE, FRETS, noteName } from '../js/config.js';

const lessons = Object.values(LESSONS);

describe('ruta', () => {
  it('tiene 7 niveles y 22 lecciones', () => {
    expect(LEVELS).toHaveLength(7);
    expect(ORDER).toHaveLength(22);
  });
  it('cada lección está en exactamente un nivel', () => {
    expect(new Set(ORDER).size).toBe(ORDER.length);
    expect([...ORDER].sort()).toEqual(Object.keys(LESSONS).sort());
  });
});

describe.each(lessons.map((l) => [l.id, l]))('lección %s', (id, l) => {
  it('tiene título, objetivo, duración y pasos', () => {
    expect(l.title).toBeTruthy();
    expect(l.goal).toBeTruthy();
    expect(l.dur).toMatch(/^\d+ min$/);
    expect(l.steps.length).toBeGreaterThan(0);
    for (const [text, hl] of l.steps) {
      expect(typeof text).toBe('string');
      expect(typeof hl).toBe('object');
    }
  });

  it('solo las lecciones de teoría van sin ejercicio', () => {
    if (!l.notes.length) expect(l.kind).toBe('teoria');
    else expect(l.bpm).toBeGreaterThan(0);
  });

  it('usa cuerdas y trastes que existen', () => {
    const positions = [
      ...l.notes.flatMap((n) => [[n.s, n.f], ...(n.shape || [])]),
      ...l.steps.flatMap(([, hl]) => hl.p || []),
    ];
    for (const [s, f] of positions) {
      expect(s).toBeGreaterThanOrEqual(1);
      expect(s).toBeLessThanOrEqual(6);
      expect(f).toBeGreaterThanOrEqual(0);
      expect(f).toBeLessThanOrEqual(FRETS);
    }
  });

  it('sus notas avanzan en el tiempo', () => {
    for (let i = 1; i < l.notes.length; i++) {
      expect(l.notes[i].b).toBeGreaterThan(l.notes[i - 1].b);
    }
  });

  it('si tiene figura, la figura tiene cada punto que citan los pasos', () => {
    if (!l.fig) return;
    const svg = FIGS[l.fig]();
    const legend = LEGEND[l.fig];
    for (let k = 1; k <= legend.length; k++) expect(svg).toContain(`data-h="${k}"`);
    for (const [, hl] of l.steps) {
      for (const k of hl.fig || []) expect(k).toBeLessThanOrEqual(legend.length);
    }
  });

  it('enlaza tutoriales externos, nunca tablaturas', () => {
    expect(l.yt).toMatch(/^[\w+]+$/);
    for (const song of l.songs) expect(song).toHaveLength(4);
  });
});

describe('catálogo', () => {
  it('calcula la altura de cada nota', () => {
    expect(LESSONS.riff.notes[0].m).toBe(BASE[6]);
    expect(noteName(LESSONS.riff.notes[0].m)).toBe('Mi2');
  });
  it('suma el bend a la nota que debe sonar', () => {
    const bend = LESSONS.bends.notes.find((n) => n.bend);
    expect(bend.m).toBe(BASE[bend.s] + bend.f + 2);
  });
});
