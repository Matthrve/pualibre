import { CONFIG } from './config.js';

/**
 * Detecta la frecuencia fundamental de un bloque de audio con autocorrelación.
 * Es una función pura: no lee ni escribe estado global, así que se puede probar sola.
 *
 * @param {Float32Array} buf Muestras de audio en el rango [-1, 1].
 * @param {number} sampleRate Frecuencia de muestreo en Hz.
 * @param {typeof CONFIG.pitch} [opts] Umbrales de detección.
 * @returns {{ freq: number, rms: number }} freq = -1 si no hay una nota clara.
 */
export function detectPitch(buf, sampleRate, opts = CONFIG.pitch) {
  const n = buf.length;
  let energy = 0;
  for (let i = 0; i < n; i++) energy += buf[i] * buf[i];
  const rms = Math.sqrt(energy / n);
  if (rms < opts.minRms) return { freq: -1, rms };

  const minLag = Math.floor(sampleRate / opts.maxFreq);
  const maxLag = Math.floor(sampleRate / opts.minFreq);
  const span = n - maxLag - 2;
  if (span <= 0) return { freq: -1, rms };

  const corr = new Float32Array(maxLag + 2);
  let best = 0;
  for (let lag = minLag; lag <= maxLag + 1; lag++) {
    let sum = 0;
    for (let i = 0; i < span; i++) sum += buf[i] * buf[i + lag];
    corr[lag] = sum;
    if (lag <= maxLag && sum > best) best = sum;
  }

  let zeroLag = 0;
  for (let i = 0; i < span; i++) zeroLag += buf[i] * buf[i];
  if (best <= 0 || best / zeroLag < opts.minClarity) return { freq: -1, rms };

  for (let lag = minLag + 1; lag < maxLag; lag++) {
    const isPeak = corr[lag] >= corr[lag - 1] && corr[lag] >= corr[lag + 1];
    if (corr[lag] > opts.peakRatio * best && isPeak) {
      // Interpolación parabólica para afinar el periodo entre dos muestras.
      const a = corr[lag - 1];
      const b = corr[lag];
      const c = corr[lag + 1];
      const den = a - 2 * b + c;
      const shift = den ? (a - c) / (2 * den) : 0;
      return { freq: sampleRate / (lag + shift), rms };
    }
  }
  return { freq: -1, rms };
}
