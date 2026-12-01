import { CONFIG } from './config.js';

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_DAYS = 40;

/** Fecha local en formato AAAA-MM-DD. */
export const dayKey = (date) =>
  date.getFullYear() +
  '-' +
  String(date.getMonth() + 1).padStart(2, '0') +
  '-' +
  String(date.getDate()).padStart(2, '0');

/** Días completos entre dos fechas AAAA-MM-DD (b − a). */
export const daysBetween = (a, b) =>
  Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);

export const defaultProgress = () => ({
  xp: 0,
  streak: 0,
  last: null,
  days: [],
  done: {},
  today: {},
});

const isCount = (v) => Number.isFinite(v) && v >= 0;

/**
 * Convierte cualquier dato guardado en un progreso válido.
 * Conserva todo lo que tenga la forma correcta y descarta lo demás, para que un dato
 * dañado no rompa la interfaz ni borre la racha del alumno.
 */
export function sanitizeProgress(raw) {
  const p = defaultProgress();
  if (!raw || typeof raw !== 'object') return p;
  if (isCount(raw.xp)) p.xp = Math.floor(raw.xp);
  if (isCount(raw.streak)) p.streak = Math.floor(raw.streak);
  if (typeof raw.last === 'string' && DAY_RE.test(raw.last)) p.last = raw.last;
  if (Array.isArray(raw.days)) {
    p.days = raw.days.filter((d) => typeof d === 'string' && DAY_RE.test(d)).slice(-MAX_DAYS);
  }
  if (raw.done && typeof raw.done === 'object') {
    for (const [id, value] of Object.entries(raw.done)) if (value === true) p.done[id] = true;
  }
  if (raw.today && typeof raw.today === 'object') {
    for (const [day, n] of Object.entries(raw.today)) {
      if (DAY_RE.test(day) && isCount(n)) p.today[day] = Math.floor(n);
    }
  }
  return p;
}

/** Racha vigente: se mantiene si el último día practicado fue hoy o ayer. */
export const currentStreak = (p, today) =>
  p.last && daysBetween(p.last, today) <= 1 ? p.streak : 0;

/** Suma el día de hoy a la racha. Devuelve false si hoy ya estaba contado. */
export function registerDay(p, today) {
  if (p.last === today) return false;
  p.streak = p.last && daysBetween(p.last, today) === 1 ? p.streak + 1 : 1;
  p.last = today;
  p.days.push(today);
  p.days = p.days.slice(-MAX_DAYS);
  return true;
}

/**
 * Progreso del alumno guardado en el navegador.
 * El almacenamiento y el reloj se pueden inyectar para las pruebas.
 */
export function createStore({
  storage = globalThis.localStorage,
  now = () => new Date(),
  key = CONFIG.storageKey,
} = {}) {
  let raw = null;
  try {
    const text = storage?.getItem(key);
    if (text) raw = JSON.parse(text);
  } catch (err) {
    console.warn('PúaLibre: no se pudo leer el progreso guardado', err);
  }
  const progress = sanitizeProgress(raw);
  const today = () => dayKey(now());
  return {
    progress,
    today,
    streak: () => currentStreak(progress, today()),
    addDay: () => registerDay(progress, today()),
    save() {
      try {
        storage?.setItem(key, JSON.stringify(progress));
      } catch (err) {
        console.warn('PúaLibre: no se pudo guardar el progreso', err);
      }
    },
  };
}
