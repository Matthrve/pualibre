import { describe, expect, it } from 'vitest';
import { FIGS, LEGEND, LESSONS, LEVELS, ORDER } from '../js/catalog.js';
import { BASE, FRETS, noteName } from '../js/config.js';

const lessons = Object.values(LESSONS);

describe('ruta', () => {
  it('tiene 9 niveles y 30 lecciones', () => {
    expect(LEVELS).toHaveLength(9);
    expect(ORDER).toHaveLength(30);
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
      ...l.notes.flatMap((n) => [[n.s, n.f], ...(n.shape || []), ...(n.hold || [])]),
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

/** Notas (clase de altura, 0 = Do) que forman cada acorde abierto. */
const TONES = { Em: [4, 7, 11], Am: [9, 0, 4], C: [0, 4, 7], G: [7, 11, 2], D: [2, 6, 9] };

describe('acordes y rasgueos', () => {
  const chordNotes = lessons.flatMap((l) => l.notes.filter((n) => n.chord));
  it('hay lecciones con acordes', () => {
    expect(chordNotes.length).toBeGreaterThan(50);
  });
  it.each(chordNotes.map((n) => [n.chord, n]))(
    'cada posición de %s pertenece al acorde',
    (ch, n) => {
      const all = [[n.s, n.f], ...(n.shape || []), ...(n.hold || [])];
      for (const [s, f] of all) expect(TONES[ch]).toContain((BASE[s] + f) % 12);
    }
  );
  it('cada rasgueo dice la dirección y trae el acorde completo', () => {
    for (const n of chordNotes.filter((q) => q.strum)) {
      expect(['d', 'u']).toContain(n.strum);
      expect(n.shape.length).toBeGreaterThanOrEqual(3);
      expect(new Set([n.s, ...n.shape.map(([s]) => s)]).size).toBe(n.shape.length + 1);
    }
  });
  it('los rasgueos de una lección no caen más juntos que media corchea', () => {
    for (const l of lessons) {
      const ns = l.notes.filter((n) => n.strum);
      for (let i = 1; i < ns.length; i++) expect(ns[i].b - ns[i - 1].b).toBeGreaterThanOrEqual(0.5);
    }
  });
  it('la lección de improvisación pide la base', () => {
    expect(LESSONS.jam.jam).toBe(true);
  });
});
