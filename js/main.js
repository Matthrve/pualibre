import { ac, events, press, vib } from './audio.js';
import { LESSONS } from './catalog.js';
import { $ } from './dom.js';
import { initGuitar3D, vibrateString } from './guitar3d.js';
import { jam, stepJam } from './jam.js';
import { updateLive } from './lesson.js';
import { G, build, drawNeck, mouse, setCamTarget, updateCamera } from './neck.js';
import { renderRail, renderStats, route, view } from './pages.js';
import { stepRun } from './practice.js';
import { S, nextUndone } from './state.js';
import { drawStrip, sizeStrip } from './strip.js';
import { stepTuner, tunerOn } from './tuner.js';

/* ---------- bucle ---------- */
export function frame() {
  S.fc++;
  const now = ac ? ac.currentTime : 0;
  while (events.length && ac && events[0].t <= now) {
    const e = events.shift();
    vib[e.s] = { t: e.t, f: e.f };
    if (e.f > 0) press[e.s] = { t: e.t, f: e.f };
    vibrateString(e.s);
  }
  let b = null;
  if (S.run) b = stepRun();
  else if (jam) stepJam();
  else if (tunerOn && S.fc % 2 === 0) stepTuner();
  if (!S.run && mouse.in && mouse.type === 'mouse' && !(S.teach && S.teach.p) && G.W) {
    const r = Math.max(0, Math.min(1, (mouse.x - G.W * 0.12) / (G.W * 0.76)));
    setCamTarget(r * (G.len - G.W));
  }
  // El mástil y la tablatura solo se dibujan en la página de lección, que es donde se ven.
  if (view === 'lesson') {
    updateCamera();
    drawNeck(now, b);
    if (S.lesson.notes.length) {
      drawStrip(b == null ? -1.5 : b);
      updateLive();
    }
  }
  requestAnimationFrame(frame);
}
if (innerWidth < 1000) $('#navD').open = false;
renderRail();
renderStats();
S.lesson = LESSONS[nextUndone()];
route();
build();
sizeStrip();
requestAnimationFrame(frame);
// En móvil la guitarra 3D arranca cuando la página ya responde; en escritorio, enseguida.
if (matchMedia('(max-width: 760px), (pointer: coarse)').matches)
  (window.requestIdleCallback || ((f) => setTimeout(f, 1)))(initGuitar3D, { timeout: 2000 });
else initGuitar3D();
