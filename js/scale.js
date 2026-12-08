/** Escalas para improvisar. Las notas son clases de altura: 0 = Do, 9 = La. */
export const SCALES = Object.freeze({
  /** Pentatónica menor más la «blue note» (quinta disminuida). */
  blues: Object.freeze([0, 3, 5, 6, 7, 10]),
  pentaMenor: Object.freeze([0, 3, 5, 7, 10]),
});

/**
 * ¿La nota MIDI m pertenece a la escala que empieza en la tónica root (0–11)?
 * @param {number} m
 * @param {number} root
 * @param {readonly number[]} [scale]
 */
export function inScale(m, root, scale = SCALES.blues) {
  const pc = (((Math.round(m) - root) % 12) + 12) % 12;
  return scale.includes(pc);
}

/** Blues de 12 compases: grado de cada compás (I, IV o V). */
export const TWELVE_BAR = Object.freeze([1, 1, 1, 1, 4, 4, 1, 1, 5, 4, 1, 5]);

/** Semitonos desde la tónica hasta cada grado. */
const DEGREE = { 1: 0, 4: 5, 5: 7 };

/**
 * Fundamental (MIDI) del acorde que suena en el compás bar de un blues en la tónica rootMidi.
 * @param {number} bar  compás contado desde 0; se repite cada 12
 * @param {number} rootMidi
 */
export function bluesChordRoot(bar, rootMidi) {
  return rootMidi + DEGREE[TWELVE_BAR[((bar % 12) + 12) % 12]];
}

/**
 * Tonalidades de la base para improvisar: tónica (clase de altura), fundamental del bajo
 * (MIDI, suena una octava más abajo) y traste de la tónica en la sexta cuerda, donde
 * empieza la caja 1 de la pentatónica.
 */
export const JAM_KEYS = Object.freeze({
  A: Object.freeze({ pc: 9, bass: 45, box: 5, name: 'La' }),
  E: Object.freeze({ pc: 4, bass: 40, box: 0, name: 'Mi' }),
  G: Object.freeze({ pc: 7, bass: 43, box: 3, name: 'Sol' }),
});
