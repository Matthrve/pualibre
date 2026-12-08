import { BASE } from './config.js';
import { LESSONS as RAW, LEVELS, FIGS, LEGEND } from './lessons.js';

/**
 * Convierte cada nota escrita como [pulso, cuerda, traste, opciones] en un objeto con
 * nombre, y calcula su altura MIDI. La práctica escribe en res y hits.
 */
function toNote([b, s, f, x = {}]) {
  return {
    b,
    s,
    f,
    m: BASE[s] + f + (x.bend || 0),
    bend: x.bend || 0,
    lab: x.lab != null ? x.lab : x.bend ? f + '↗' : String(f),
    shape: x.shape || null,
    hold: x.hold || null,
    chord: x.chord || null,
    strum: x.strum || null,
    ear: x.ear || null,
    oct: !!x.oct,
    res: null,
    hits: 0,
  };
}

export const LESSONS = Object.fromEntries(
  Object.entries(RAW).map(([id, o]) => {
    const notes = (o.notes || []).map(toNote);
    // ear: ejercicio de oído (las notas se esconden y suenan como pregunta).
    return [id, { ...o, songs: o.songs || [], notes, ear: notes.some((n) => n.ear) }];
  })
);

/** Todas las lecciones en el orden de la ruta. */
export const ORDER = LEVELS.flatMap((l) => l.ids);

export { LEVELS, FIGS, LEGEND };
