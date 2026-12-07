/**
 * Ajustes y constantes musicales de PúaLibre.
 * Los umbrales de la detección y de la calificación viven aquí para poder calibrarlos
 * sin buscar números sueltos por el código.
 */

export const CONFIG = Object.freeze({
  storageKey: 'pualibre-v3',
  pitch: Object.freeze({
    /** Volumen mínimo (RMS) para intentar detectar una nota. */
    minRms: 0.005,
    /** Claridad mínima (pico de autocorrelación / energía) para aceptar una nota. */
    minClarity: 0.55,
    /** Primer pico que supere esta fracción del máximo se toma como el periodo. */
    peakRatio: 0.9,
    minFreq: 70,
    maxFreq: 1000,
  }),
  /** Detección de golpes (rasgueos): busca subidas bruscas de volumen. */
  onset: Object.freeze({
    /** El volumen debe multiplicarse por esto respecto al mínimo reciente. */
    ratio: 1.4,
    /** Volumen mínimo para que cuente como golpe. */
    minRms: 0.01,
    /** Tiempo mínimo entre dos golpes, en segundos. */
    refractorySeconds: 0.12,
    /** Cuántas lecturas anteriores se miran para comparar. */
    lookback: 3,
  }),
  practice: Object.freeze({
    /** Pulsos de cuenta atrás antes de empezar en «Con tempo». */
    countIn: 4,
    /** Margen para aceptar una nota, en pulsos, antes o después de su momento. */
    hitWindowBeats: 0.3,
    /** Diferencia máxima, en segundos, para calificar una nota como «perfecta». */
    perfectSeconds: 0.12,
    /** Retraso típico del micrófono que se descuenta al calificar el tiempo. */
    micLatencySeconds: 0.07,
    /** Lecturas seguidas de la nota correcta para aceptarla. */
    stableFramesTempo: 2,
    stableFramesWait: 3,
    /** Lecturas seguidas de una nota equivocada antes de avisar. */
    wrongFrames: 8,
    /** Lecturas que se ignoran después de avisar de una nota equivocada. */
    wrongCooldown: 30,
    /** Una nota repetida cuenta como nueva si el volumen baja de esta fracción del pico. */
    reattackRatio: 0.45,
    /** Por debajo de este volumen se considera silencio. */
    silenceRms: 0.004,
    /** Tolerancia de afinación al comparar notas, en semitonos. */
    toleranceSemitones: 0.6,
    /** Porcentaje necesario para superar una lección. */
    passPercent: 70,
  }),
  xp: Object.freeze({ perNote: 5, passBonus: 25, theory: 20 }),
  /** Escala de la barra de señal del micrófono (RMS × factor = %). */
  meterScale: 900,
});

/** Color de cada cuerda, de la 1 (Mi aguda) a la 6 (Mi grave). */
export const COL = Object.freeze({
  1: '#c08cff',
  2: '#4fd97f',
  3: '#ffa43a',
  4: '#45a8ff',
  5: '#ffd84a',
  6: '#ff5468',
});

/** Nota MIDI de cada cuerda al aire en afinación estándar. */
export const BASE = Object.freeze({ 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 });

export const NOTE_NAMES = Object.freeze([
  'Do',
  'Do#',
  'Re',
  'Re#',
  'Mi',
  'Fa',
  'Fa#',
  'Sol',
  'Sol#',
  'La',
  'La#',
  'Si',
]);

export const STRING_NAMES = Object.freeze({
  1: '1ª cuerda',
  2: '2ª cuerda',
  3: '3ª cuerda',
  4: '4ª cuerda',
  5: '5ª cuerda',
  6: '6ª cuerda',
});

export const FRETS = 22;

/** Nombre de una nota MIDI con su octava, por ejemplo 40 → «Mi2». */
export const noteName = (midi) =>
  NOTE_NAMES.at(((midi % 12) + 12) % 12) + (Math.floor(midi / 12) - 1);

export const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

export const freqToMidi = (freq) => 12 * Math.log2(freq / 440) + 69;
