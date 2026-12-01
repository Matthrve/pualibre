import { describe, expect, it } from 'vitest';
import { detectPitch } from '../js/pitch.js';
import { BASE, freqToMidi, midiToFreq } from '../js/config.js';

/** Tono parecido a una cuerda: fundamental + armónicos que decaen. */
function tone(freq, sampleRate, n = 2048, amp = 0.3) {
  const buf = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    buf[i] =
      amp * Math.sin(2 * Math.PI * freq * t) +
      amp * 0.5 * Math.sin(4 * Math.PI * freq * t) +
      amp * 0.3 * Math.sin(6 * Math.PI * freq * t);
  }
  return buf;
}

/** Ruido determinista (generador congruencial) para que la prueba no varíe. */
function noise(n = 2048, amp = 0.3) {
  let seed = 12345;
  const buf = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    buf[i] = amp * ((seed / 2147483648) * 2 - 1);
  }
  return buf;
}

describe('detectPitch', () => {
  for (const sampleRate of [44100, 48000]) {
    for (const [s, midi] of Object.entries(BASE)) {
      it(`reconoce la cuerda ${s} al aire a ${sampleRate} Hz`, () => {
        const { freq } = detectPitch(tone(midiToFreq(midi), sampleRate), sampleRate);
        expect(Math.abs(freqToMidi(freq) - midi)).toBeLessThan(0.3);
      });
    }
  }

  it('reconoce notas pisadas en el traste 12 de la 1ª cuerda', () => {
    const midi = BASE[1] + 12;
    const { freq } = detectPitch(tone(midiToFreq(midi), 48000), 48000);
    expect(Math.abs(freqToMidi(freq) - midi)).toBeLessThan(0.3);
  });

  it('no inventa una nota en silencio', () => {
    const { freq, rms } = detectPitch(new Float32Array(2048), 48000);
    expect(freq).toBe(-1);
    expect(rms).toBe(0);
  });

  it('no inventa una nota en el ruido', () => {
    expect(detectPitch(noise(), 48000).freq).toBe(-1);
  });

  it('informa el volumen aunque no haya nota', () => {
    const { rms } = detectPitch(noise(2048, 0.2), 48000);
    expect(rms).toBeGreaterThan(0.05);
  });
});
