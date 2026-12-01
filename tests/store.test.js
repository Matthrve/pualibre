import { describe, expect, it, vi } from 'vitest';
import {
  createStore,
  currentStreak,
  dayKey,
  daysBetween,
  defaultProgress,
  registerDay,
  sanitizeProgress,
} from '../js/store.js';

describe('fechas', () => {
  it('forma la clave del día con ceros', () => {
    expect(dayKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
  it('cuenta los días entre dos fechas, también al cambiar de mes', () => {
    expect(daysBetween('2026-11-30', '2026-12-01')).toBe(1);
    expect(daysBetween('2026-12-01', '2026-12-01')).toBe(0);
  });
});

describe('sanitizeProgress', () => {
  it('devuelve un progreso vacío si no hay datos', () => {
    expect(sanitizeProgress(null)).toEqual(defaultProgress());
    expect(sanitizeProgress('texto')).toEqual(defaultProgress());
  });
  it('conserva lo válido y descarta lo dañado', () => {
    const p = sanitizeProgress({
      xp: 120,
      streak: 3,
      last: '2026-12-01',
      days: ['2026-11-30', 'ayer', 7, '2026-12-01'],
      done: { riff: true, penta: 'sí' },
      today: { '2026-12-01': 2, malo: 4 },
      extra: 'se ignora',
    });
    expect(p).toEqual({
      xp: 120,
      streak: 3,
      last: '2026-12-01',
      days: ['2026-11-30', '2026-12-01'],
      done: { riff: true },
      today: { '2026-12-01': 2 },
    });
  });
  it('no acepta XP negativa ni días con formato raro', () => {
    const p = sanitizeProgress({ xp: -5, last: '1/12/2026', days: 'no' });
    expect(p.xp).toBe(0);
    expect(p.last).toBe(null);
    expect(p.days).toEqual([]);
  });
});

describe('racha', () => {
  it('empieza en 1 el primer día', () => {
    const p = defaultProgress();
    expect(registerDay(p, '2026-12-01')).toBe(true);
    expect(p.streak).toBe(1);
  });
  it('sube un día si se practica al día siguiente', () => {
    const p = { ...defaultProgress(), streak: 4, last: '2026-11-30', days: ['2026-11-30'] };
    registerDay(p, '2026-12-01');
    expect(p.streak).toBe(5);
  });
  it('no cuenta dos veces el mismo día', () => {
    const p = { ...defaultProgress(), streak: 2, last: '2026-12-01', days: ['2026-12-01'] };
    expect(registerDay(p, '2026-12-01')).toBe(false);
    expect(p.streak).toBe(2);
  });
  it('vuelve a 1 si se salta un día', () => {
    const p = { ...defaultProgress(), streak: 9, last: '2026-11-28', days: ['2026-11-28'] };
    registerDay(p, '2026-12-01');
    expect(p.streak).toBe(1);
  });
  it('se muestra en 0 si la última práctica fue hace dos días o más', () => {
    const p = { ...defaultProgress(), streak: 6, last: '2026-11-29' };
    expect(currentStreak(p, '2026-12-01')).toBe(0);
    expect(currentStreak(p, '2026-11-30')).toBe(6);
  });
  it('guarda como máximo 40 días', () => {
    const p = defaultProgress();
    for (let d = 1; d <= 45; d++) registerDay(p, dayKey(new Date(2026, 0, d)));
    expect(p.days).toHaveLength(40);
    expect(p.streak).toBe(45);
  });
});

describe('createStore', () => {
  const memoryStorage = (initial = {}) => {
    const data = { ...initial };
    return {
      getItem: (k) => (k in data ? data[k] : null),
      setItem: (k, v) => {
        data[k] = v;
      },
      data,
    };
  };

  it('guarda y vuelve a leer el progreso', () => {
    const storage = memoryStorage();
    const now = () => new Date(2026, 11, 1);
    const a = createStore({ storage, now, key: 'k' });
    a.progress.xp = 50;
    a.addDay();
    a.save();
    const b = createStore({ storage, now, key: 'k' });
    expect(b.progress.xp).toBe(50);
    expect(b.streak()).toBe(1);
  });

  it('sobrevive a un JSON dañado sin perder la app', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const s = createStore({ storage: memoryStorage({ k: '{roto' }), key: 'k' });
    expect(s.progress).toEqual(defaultProgress());
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('funciona aunque el navegador no tenga almacenamiento', () => {
    const s = createStore({ storage: undefined, key: 'k' });
    expect(() => s.save()).not.toThrow();
  });
});
