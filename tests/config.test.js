import { describe, expect, it } from 'vitest';
import { CONFIG, freqToMidi, midiToFreq, noteName } from '../js/config.js';

describe('notas', () => {
  it('nombra las notas con su octava', () => {
    expect(noteName(40)).toBe('Mi2');
    expect(noteName(69)).toBe('La4');
    expect(noteName(61)).toBe('Do#4');
  });
  it('convierte entre MIDI y frecuencia', () => {
    expect(midiToFreq(69)).toBe(440);
    expect(freqToMidi(440)).toBe(69);
    expect(freqToMidi(midiToFreq(40))).toBeCloseTo(40, 10);
  });
});

describe('CONFIG', () => {
  it('no se puede modificar por accidente', () => {
    expect(Object.isFrozen(CONFIG)).toBe(true);
    expect(Object.isFrozen(CONFIG.practice)).toBe(true);
  });
  it('mantiene la clave de guardado para no perder el progreso de nadie', () => {
    expect(CONFIG.storageKey).toBe('pualibre-v3');
  });
});
