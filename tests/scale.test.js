import { describe, expect, it } from 'vitest';
import { SCALES, TWELVE_BAR, bluesChordRoot, inScale } from '../js/scale.js';

const A = 9;

describe('inScale', () => {
  it('acepta las notas de la pentatónica de La menor en cualquier octava', () => {
    // La, Do, Re, Mi, Sol
    for (const m of [45, 48, 50, 52, 55, 57, 60, 69, 72]) expect(inScale(m, A)).toBe(true);
  });
  it('acepta la blue note (Re#) solo en la escala de blues', () => {
    expect(inScale(51, A)).toBe(true);
    expect(inScale(51, A, SCALES.pentaMenor)).toBe(false);
  });
  it('rechaza notas fuera de la escala', () => {
    // Si, Fa, Fa#, Sol#, La#
    for (const m of [47, 53, 54, 56, 58]) expect(inScale(m, A)).toBe(false);
  });
  it('redondea notas un poco desafinadas', () => {
    expect(inScale(57.3, A)).toBe(true);
    expect(inScale(56.7, A)).toBe(true);
  });
});

describe('blues de 12 compases', () => {
  it('sigue I-I-I-I IV-IV-I-I V-IV-I-V', () => {
    expect(TWELVE_BAR).toEqual([1, 1, 1, 1, 4, 4, 1, 1, 5, 4, 1, 5]);
  });
  it('en La usa La, Re y Mi', () => {
    expect(bluesChordRoot(0, 45)).toBe(45);
    expect(bluesChordRoot(4, 45)).toBe(50);
    expect(bluesChordRoot(8, 45)).toBe(52);
  });
  it('vuelve a empezar después del compás 12', () => {
    expect(bluesChordRoot(12, 45)).toBe(bluesChordRoot(0, 45));
    expect(bluesChordRoot(20, 45)).toBe(bluesChordRoot(8, 45));
  });
});
