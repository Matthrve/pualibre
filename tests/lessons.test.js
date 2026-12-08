import { describe, expect, it } from 'vitest';
import { JAM_KEYS } from '../js/scale.js';
import { FIGS, LEGEND, LESSONS, LEVELS, ORDER } from '../js/catalog.js';
import { BASE, CONFIG, FRETS, noteName } from '../js/config.js';

const lessons = Object.values(LESSONS);

describe('ruta', () => {
  it('tiene 11 niveles y 42 lecciones', () => {
    expect(LEVELS).toHaveLength(11);
    expect(ORDER).toHaveLength(42);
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
const TONES = {
  Em: [4, 7, 11],
  Am: [9, 0, 4],
  C: [0, 4, 7],
  G: [7, 11, 2],
  D: [2, 6, 9],
  F: [5, 9, 0],
  Bm: [11, 2, 6],
};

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
  it('los rasgueos de una lección dejan tiempo al detector entre golpe y golpe', () => {
    for (const l of lessons) {
      const ns = l.notes.filter((n) => n.strum);
      for (let i = 1; i < ns.length; i++) {
        const seconds = ((ns[i].b - ns[i - 1].b) * 60) / l.bpm;
        expect(seconds).toBeGreaterThanOrEqual(CONFIG.onset.refractorySeconds * 1.5);
      }
    }
  });
  it('la lección de improvisación pide la base', () => {
    expect(LESSONS.jam.jam).toBe(true);
  });
});

const pc = (n) => (BASE[n.s] + n.f) % 12;

describe('teoría de las lecciones nuevas', () => {
  it('las cajas de la pentatónica solo usan La, Do, Re, Mi y Sol', () => {
    for (const id of ['penta-cajas', 'penta-mastil'])
      for (const n of LESSONS[id].notes) expect([9, 0, 2, 4, 7]).toContain(pc(n));
  });
  it('cada caja tiene dos notas por cuerda', () => {
    for (const id of ['penta-cajas', 'penta-mastil']) {
      const ns = LESSONS[id].notes;
      for (const half of [ns.slice(0, 12), ns.slice(12)])
        for (let s = 1; s <= 6; s++) expect(half.filter((n) => n.s === s)).toHaveLength(2);
    }
  });
  it('cada intervalo está a los semitonos que dice su nombre', () => {
    const ST = { b3: 3, 3: 4, 4: 5, 5: 7, 8: 12 };
    const ns = LESSONS.intervalos.notes;
    for (let i = 1; i < ns.length; i += 2) {
      expect(ns[i - 1].lab).toBe('R');
      expect(ns[i].m - ns[i - 1].m).toBe(ST[ns[i].lab]);
    }
  });
  it('los grados de Do mayor caen en su nota', () => {
    const DEG = { I: 0, ii: 2, iii: 4, IV: 5, V: 7, vi: 9, 'vii°': 11 };
    for (const n of LESSONS.armonia.notes) expect(pc(n)).toBe(DEG[n.lab]);
  });
  it('marca como lección de oído solo las que tienen notas escondidas', () => {
    expect(lessons.filter((l) => l.ear).map((l) => l.title)).toHaveLength(2);
    expect(LESSONS['oido-notas'].ear).toBe(true);
    expect(LESSONS.riff.ear).toBe(false);
  });
  it('los ejercicios de oído esconden notas dentro de la zona que anuncian', () => {
    const ear = ['oido-notas', 'oido-intervalos'].flatMap((id) => LESSONS[id].notes);
    expect(ear.length).toBeGreaterThan(15);
    for (const n of ear) {
      expect(n.ear.hint).toBeTruthy();
      expect(n.f).toBeGreaterThanOrEqual(n.ear.range[0]);
      expect(n.f).toBeLessThanOrEqual(n.ear.range[1]);
    }
  });
  it('los intervalos de oído suenan a la distancia correcta desde La', () => {
    const ST = { b3: 3, 3: 4, 4: 5, 5: 7, 8: 12 };
    for (const n of LESSONS['oido-intervalos'].notes) {
      const [s, f] = n.ear.before[0];
      expect(n.m - (BASE[s] + f)).toBe(ST[n.lab]);
    }
  });
  it('cada tonalidad de la base tiene su tónica en la sexta cuerda y en el bajo', () => {
    for (const k of Object.values(JAM_KEYS)) {
      expect((BASE[6] + k.box) % 12).toBe(k.pc);
      expect(k.bass % 12).toBe(k.pc);
    }
  });
  it('las lecciones con base usan una tonalidad que existe', () => {
    for (const l of lessons.filter((q) => q.jam))
      expect(Object.keys(JAM_KEYS)).toContain(l.jam === true ? 'A' : l.jam);
  });
});
