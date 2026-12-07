import { CONFIG } from './config.js';

/**
 * Detector de golpes para el rasgueo. No mira la altura de la nota (un acorde mezcla
 * seis), sino el volumen: hay golpe cuando el volumen salta muy por encima del mínimo de
 * las últimas lecturas. Así un acorde que sigue sonando no cuenta dos veces y un
 * ataque que tarda un par de lecturas en subir no se pierde ni cuenta dos veces: tras un
 * golpe, el siguiente solo cuenta cuando el volumen ya empezó a bajar.
 *
 * @param {{ratio:number,minRms:number,refractorySeconds:number,lookback:number}} [opts]
 */
export function createOnsetDetector(opts = CONFIG.onset) {
  let hist = [];
  let last = -Infinity;
  let armed = true;
  let prev = 0;
  return {
    /**
     * Da una lectura de volumen y su momento en segundos; devuelve true si es un golpe.
     * @param {number} rms
     * @param {number} t
     */
    feed(rms, t) {
      const ref = hist.length ? Math.min(...hist) : 0;
      if (rms < prev) armed = true;
      const hit =
        armed && rms >= opts.minRms && rms > ref * opts.ratio && t - last >= opts.refractorySeconds;
      if (hit) {
        last = t;
        armed = false;
      }
      prev = rms;
      hist.push(rms);
      if (hist.length > opts.lookback) hist.shift();
      return hit;
    },
    reset() {
      hist = [];
      last = -Infinity;
      armed = true;
      prev = 0;
    },
  };
}
