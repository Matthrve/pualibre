import { getMic, hear, mic, releaseMic } from './audio.js';
import { CONFIG, noteName as nname } from './config.js';
import { $ } from './dom.js';
import { view } from './pages.js';
import { stopPractice } from './practice.js';

/* ---------- afinador ---------- */
export let tunerOn = false,
  tSm = -1;
$('#ticks').innerHTML = Array.from({ length: 21 }, (_, i) => {
  const a = ((-60 + i * 6) * Math.PI) / 180,
    r1 = i % 5 ? 196 : 186,
    x1 = 260 + Math.sin(a) * r1,
    y1 = 270 - Math.cos(a) * r1,
    x2 = 260 + Math.sin(a) * 204,
    y2 = 270 - Math.cos(a) * 204;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-opacity="${i % 5 ? 0.35 : 0.8}" stroke-width="${i % 5 ? 2 : 3}"/>`;
}).join('');
export async function setTuner(on, quiet) {
  let failed = false;
  if (on) {
    stopPractice();
    $('#tInfo').textContent = 'Pidiendo permiso para usar el micrófono…';
    const m = await getMic();
    if (!m) {
      on = false;
      failed = true;
    }
  }
  tunerOn = on;
  $('#tunerBtn').textContent = on ? 'Apagar afinador' : 'Encender afinador';
  if (on) $('#tInfo').textContent = 'Micrófono encendido. Toca una cuerda al aire…';
  if (!on) {
    if (view !== 'lesson') releaseMic();
    $('#needle').style.transform = 'rotate(0deg)';
    $('#tNote').textContent = '–';
    $('#tLvl').style.width = '0';
    if (!failed && !quiet)
      $('#tInfo').textContent = 'Afinador apagado. Pulsa el botón para encenderlo';
  }
}
$('#tunerBtn').addEventListener('click', () => setTuner(!tunerOn));
export const OPEN = {
  40: '6ª cuerda (Mi)',
  45: '5ª cuerda (La)',
  50: '4ª cuerda (Re)',
  55: '3ª cuerda (Sol)',
  59: '2ª cuerda (Si)',
  64: '1ª cuerda (Mi)',
};
export function stepTuner() {
  const h = hear();
  $('#tLvl').style.width = Math.min(100, mic.rms * CONFIG.meterScale) + '%';
  if (h < 0) {
    $('#tInfo').textContent =
      mic.rms > 0.005
        ? 'Escucho sonido, pero no una nota clara. Toca una sola cuerda'
        : 'Toca una cuerda al aire… (si la barra no se mueve, el micrófono no te escucha)';
    return;
  }
  tSm = tSm < 0 || Math.abs(tSm - h) > 0.7 ? h : tSm * 0.8 + h * 0.2;
  const r = Math.round(tSm),
    c = Math.round((tSm - r) * 100);
  $('#tNote').textContent = nname(r);
  $('#needle').style.transform = `rotate(${Math.max(-60, Math.min(60, c * 1.2))}deg)`;
  $('#tInfo').textContent =
    (Math.abs(c) <= 5
      ? '¡Afinada!'
      : c < 0
        ? `${-c} cents bajo: sube la tensión`
        : `${c} cents alto: baja la tensión`) + (OPEN[r] ? ' · ' + OPEN[r] : '');
}
