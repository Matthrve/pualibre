import { createStore } from './store.js';
import { LESSONS, ORDER } from './catalog.js';

/** Progreso del alumno (racha, XP, lecciones hechas). */
export const store = createStore();
export const st = store.progress;
export const save = () => store.save();
export const today = () => store.today();
export const streak = () => store.streak();
export const addDay = () => store.addDay();
export const nextUndone = () => ORDER.find((id) => !st.done[id]) || ORDER[0];

/**
 * Estado compartido de la sesión.
 * lesson: lección abierta · run: ejercicio en curso (o null) · teach: lo que la voz resalta
 * heard: nota MIDI que escucha el micrófono (-1 = ninguna) · fc: contador de fotogramas
 */
export const S = {
  lesson: LESSONS.riff,
  run: null,
  teach: null,
  heard: -1,
  fc: 0,
  jamOn: false,
  jamKey: null,
};
