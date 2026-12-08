/* PúaLibre · guitarra eléctrica 3D de la portada (Three.js r128, cargado como script clásico) */
import { audio, pluck } from './audio.js';
import { COL } from './config.js';
import { $ } from './dom.js';

let strike3d = null;

/** Hace vibrar una cuerda de la guitarra 3D (se llama cuando suena una nota). */
export function vibrateString(s) {
  if (strike3d) strike3d(s);
}

/** Crea la escena 3D. Si no hay WebGL o Three.js, la portada sigue sin la guitarra. */
export function initGuitar3D() {
  const T = window.THREE,
    canvas = $('#g3d');
  if (!T) return;
  // En móvil (pantalla estrecha o táctil) se dibuja más ligero: sin antialias, a 1,5x
  // como máximo y a 30 fps. En escritorio todo queda igual.
  const LITE = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  let R;
  try {
    R = new T.WebGLRenderer({ canvas, antialias: !LITE, alpha: true });
  } catch {
    return; // Sin WebGL: la portada se queda sin guitarra 3D.
  }
  R.setPixelRatio(Math.min(LITE ? 1.5 : 2, devicePixelRatio || 1));
  R.outputEncoding = T.sRGBEncoding;
  R.toneMapping = T.ACESFilmicToneMapping;
  R.toneMappingExposure = 1;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.1, 500);
  camera.position.set(0, 0, 62);
  const env = new T.Scene();
  const box = (c, x, y, z, w, h, d) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: c }));
    m.position.set(x, y, z);
    env.add(m);
  };
  env.background = new T.Color('#05050a');
  box('#ffffff', 0, 30, 0, 18, 1, 5);
  box('#101a55', -30, 0, 0, 1, 30, 30);
  box('#3a0a28', 30, 0, 0, 1, 30, 30);
  box('#3a1806', 0, 0, -30, 20, 6, 1);
  box('#ffffff', -10, 8, 30, 8, 1.5, 1);
  box('#ffffff', 12, -4, 30, 4, 8, 1);
  const pm = new T.PMREMGenerator(R);
  scene.environment = pm.fromScene(env, 0.04).texture;
  scene.add(new T.AmbientLight('#ffffff', 0.06));
  const key = new T.DirectionalLight('#fff1e0', 0.9);
  key.position.set(10, 20, 30);
  scene.add(key);
  const blue = new T.SpotLight('#4a63ff', 1.5, 140, 0.6, 0.5);
  blue.position.set(-40, 25, 25);
  scene.add(blue);
  const mag = new T.SpotLight('#ff3aa8', 0.9, 140, 0.6, 0.5);
  mag.position.set(40, -20, 25);
  scene.add(mag);
  const rim = new T.PointLight('#ff8a3d', 1.4, 80);
  rim.position.set(0, 0, -18);
  scene.add(rim);
  const M = {
    body: new T.MeshPhysicalMaterial({
      color: '#b0101f',
      metalness: 0.1,
      roughness: 0.42,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 0.7,
    }),
    guard: new T.MeshPhysicalMaterial({
      color: '#16161a',
      roughness: 0.3,
      clearcoat: 0.8,
      envMapIntensity: 0.6,
    }),
    chrome: new T.MeshStandardMaterial({ color: '#f2f2f2', metalness: 1, roughness: 0.16 }),
    maple: new T.MeshPhysicalMaterial({
      color: '#b77a35',
      roughness: 0.5,
      clearcoat: 0.5,
      envMapIntensity: 0.4,
    }),
    rose: new T.MeshStandardMaterial({ color: '#3a2114', roughness: 0.75 }),
    cream: new T.MeshStandardMaterial({ color: '#1c1c20', roughness: 0.45, envMapIntensity: 0.5 }),
    pearl: new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2, metalness: 0.2 }),
    dark: new T.MeshStandardMaterial({ color: '#222', roughness: 0.5 }),
    str: new T.MeshStandardMaterial({
      color: '#e8e8e8',
      metalness: 1,
      roughness: 0.22,
      emissive: '#000',
    }),
  };
  Object.values(M).forEach((m) => m.color && m.color.convertSRGBToLinear());
  const gtrG = new T.Group(),
    inner = new T.Group();
  gtrG.add(inner);
  scene.add(gtrG);
  const ext = (shape, depth, mat, z, bev) => {
    const g = new T.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: !!bev,
      bevelThickness: bev || 0,
      bevelSize: bev ? bev * 1.2 : 0,
      bevelSegments: 6,
      curveSegments: 48,
    });
    const m = new T.Mesh(g, mat);
    m.position.z = z;
    inner.add(m);
    return m;
  };
  const bs = new T.Shape();
  bs.moveTo(-9, 0);
  bs.bezierCurveTo(-9, -4.6, -6, -6.9, -2, -6.4);
  bs.bezierCurveTo(1, -6, 2.2, -4.2, 4, -4.1);
  bs.bezierCurveTo(6, -4, 8.3, -5.6, 10, -4.9);
  bs.bezierCurveTo(11.1, -4.4, 10.6, -2.6, 8.6, -2.05);
  bs.lineTo(8.6, 2.05);
  bs.bezierCurveTo(10.6, 2.6, 12.2, 3.7, 11.8, 4.9);
  bs.bezierCurveTo(11.3, 6.1, 9, 5.7, 7.5, 4.7);
  bs.bezierCurveTo(5.5, 3.7, 3, 4.5, 1.5, 5.5);
  bs.bezierCurveTo(-1, 7.1, -6, 7.3, -8, 4.6);
  bs.bezierCurveTo(-9.2, 3, -9, 1.5, -9, 0);
  ext(bs, 1.5, M.body, -0.75, 0.28);
  const gs = new T.Shape();
  gs.moveTo(-5.4, 0.6);
  gs.splineThru([
    new T.Vector2(-4.2, -2.6),
    new T.Vector2(-0.5, -3.6),
    new T.Vector2(4, -3.2),
    new T.Vector2(7.2, -1.8),
    new T.Vector2(8.5, -1.4),
  ]);
  gs.lineTo(8.5, 1.4);
  gs.splineThru([
    new T.Vector2(7.4, 3.1),
    new T.Vector2(4, 3.6),
    new T.Vector2(0.5, 4.6),
    new T.Vector2(-3.2, 4.1),
    new T.Vector2(-5.4, 0.6),
  ]);
  ext(gs, 0.08, M.guard, 1.03);
  const add = (geo, mat, x, y, z, rx, ry, rz) => {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx) m.rotation.x = rx;
    if (ry) m.rotation.y = ry;
    if (rz) m.rotation.z = rz;
    inner.add(m);
    return m;
  };
  [
    [7.3, 0],
    [4.9, 0],
    [2.1, 0.12],
  ].forEach(([x, r]) => {
    add(new T.BoxGeometry(0.75, 2.9, 0.32), M.cream, x, 0, 1.25, 0, 0, r);
    for (let i = 0; i < 6; i++)
      add(
        new T.CylinderGeometry(0.07, 0.07, 0.06, 10),
        M.chrome,
        x + Math.sin(r) * (i - 2.5) * 0.42 * -1,
        (i - 2.5) * 0.42,
        1.43,
        Math.PI / 2
      );
  });
  add(new T.BoxGeometry(1.7, 3.2, 0.22), M.chrome, -0.4, 0, 1.18);
  for (let i = 0; i < 6; i++)
    add(
      new T.BoxGeometry(0.5, 0.34, 0.28),
      M.chrome,
      -0.1 + (i % 2) * 0.15,
      -1.05 + i * 0.42,
      1.38
    );
  [
    [-1.2, -2.9],
    [-2.7, -2.4],
    [-4, -1.6],
  ].forEach(([x, y]) =>
    add(new T.CylinderGeometry(0.48, 0.52, 0.5, 24), M.cream, x, y, 1.33, Math.PI / 2)
  );
  add(new T.BoxGeometry(0.9, 0.18, 0.12), M.chrome, 1.2, -3.3, 1.15, 0, 0, 0.5);
  const S = 22,
    fx = (f) => S - S * (1 - Math.pow(2, -f / 12)),
    wAt = (x) => 0.83 + (0.27 * (S - x)) / (S - 6.2);
  const tz = (x0, x1, w0, w1) => {
    const s = new T.Shape();
    s.moveTo(x0, -w0);
    s.lineTo(x1, -w1);
    s.lineTo(x1, w1);
    s.lineTo(x0, w0);
    s.closePath();
    return s;
  };
  ext(tz(7.6, 22.1, 1.12, 0.86), 0.55, M.maple, 0.65);
  ext(tz(6.2, 22, 1.1, 0.83), 0.26, M.rose, 1.2);
  for (let f = 1; f <= 21; f++) {
    const x = fx(f);
    add(new T.BoxGeometry(0.07, wAt(x) * 2, 0.09), M.chrome, x, 0, 1.5);
  }
  const inl = (x, y) =>
    add(new T.CylinderGeometry(0.13, 0.13, 0.03, 20), M.pearl, x, y, 1.465, Math.PI / 2);
  [3, 5, 7, 9, 15, 17, 19, 21].forEach((f) => inl((fx(f) + fx(f - 1)) / 2, 0));
  inl((fx(12) + fx(11)) / 2, 0.45);
  inl((fx(12) + fx(11)) / 2, -0.45);
  add(new T.BoxGeometry(0.18, 1.72, 0.3), M.cream, 22.05, 0, 1.55);
  const hs = new T.Shape();
  hs.moveTo(22, -0.83);
  hs.splineThru([new T.Vector2(24.5, -0.95), new T.Vector2(27.5, -1.3), new T.Vector2(29.6, -1)]);
  hs.splineThru([
    new T.Vector2(30, 0.2),
    new T.Vector2(28.8, 1.85),
    new T.Vector2(26.8, 2.1),
    new T.Vector2(24.6, 1.45),
    new T.Vector2(22.6, 0.95),
  ]);
  hs.lineTo(22, 0.83);
  ext(hs, 0.45, M.maple, 0.85, 0.08);
  const yb = (s) => -1.05 + (6 - s) * 0.42,
    yn = (s) => -0.7 + (6 - s) * 0.28,
    post = (s) => {
      const i = 6 - s,
        x = 23.3 + i * 1.08;
      return [x, 0.62 + i * 0.21];
    };
  for (let s = 1; s <= 6; s++) {
    const [px, py] = post(s);
    add(new T.CylinderGeometry(0.13, 0.13, 0.42, 14), M.chrome, px, py, 1.5, Math.PI / 2);
    add(new T.CylinderGeometry(0.24, 0.24, 0.08, 20), M.chrome, px, py, 1.32, Math.PI / 2);
    add(new T.BoxGeometry(0.32, 0.75, 0.18), M.chrome, px, py + 0.62, 1.1);
    add(new T.CylinderGeometry(0.28, 0.28, 0.14, 20), M.cream, px, py + 1.12, 1.1);
  }
  const cyl = (a, b, r, mat) => {
    const d = new T.Vector3().subVectors(b, a),
      len = d.length(),
      m = new T.Mesh(new T.CylinderGeometry(r, r, len, 10, 1), mat);
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    inner.add(m);
    return m;
  };
  const strings = {},
    hits = [];
  for (let s = 1; s <= 6; s++) {
    const r = [0.016, 0.02, 0.026, 0.032, 0.038, 0.045][s - 1],
      mat = M.str.clone(),
      a = new T.Vector3(-0.1, yb(s), 1.6),
      b = new T.Vector3(22.05, yn(s), 1.72),
      [px, py] = post(s);
    const m = cyl(a, b, r, mat);
    cyl(b, new T.Vector3(px, py, 1.62), r, mat);
    const h = cyl(a, b, 0.22, new T.MeshBasicMaterial({ visible: false }));
    h.userData.s = s;
    hits.push(h);
    strings[s] = { m, mat, amp: 0 };
  }
  inner.position.set(-10.5, 0, 0);
  inner.traverse((o) => {
    if (o.isMesh) o.castShadow = false;
  });
  const pg = new T.BufferGeometry(),
    pn = 420,
    pos = new Float32Array(pn * 3);
  for (let i = 0; i < pn; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 90;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
  }
  pg.setAttribute('position', new T.BufferAttribute(pos, 3));
  const pts = new T.Points(
    pg,
    new T.PointsMaterial({
      color: '#ffd9b0',
      size: 0.18,
      transparent: true,
      opacity: 0.55,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(pts);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 1,
    H = 1,
    wide = true;
  function size() {
    if (!canvas.clientWidth) return;
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    R.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    wide = W > 900;
    gtrG.position.set(wide ? 15 : 0, wide ? -1 : -13, 0);
    const s = wide ? Math.min(1.05, W / 1650) : Math.min(0.95, W / 560);
    gtrG.scale.setScalar(s);
  }
  new ResizeObserver(size).observe(canvas);
  size();
  const ray = new T.Raycaster(),
    ptr = new T.Vector2(),
    look = { x: 0, y: 0 };
  let down = false,
    lastS = null,
    hoverS = null,
    t0 = performance.now(),
    seen = false;
  const pick = (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const h = ray.intersectObjects(hits)[0];
    return h ? h.object.userData.s : null;
  };
  /* Modo quieto (solo móvil): si el teléfono no llega a ~18 fps, la guitarra deja de
     animarse sola y solo se mueve un momento cuando la tocas o haces scroll. */
  let still = false,
    wakeUntil = 0;
  const wake = () => (wakeUntil = performance.now() + 1500);
  addEventListener('scroll', wake, { passive: true });
  canvas.addEventListener('pointerdown', wake);
  strike3d = (s) => {
    if (strings[s]) strings[s].amp = 1;
    wake();
  };
  const strike = (s) => {
    pluck(s, 0);
    if (!seen) {
      seen = true;
      $('#chip').style.opacity = 0;
    }
  };
  canvas.addEventListener('pointermove', (e) => {
    wake();
    const r = canvas.getBoundingClientRect();
    look.x = (e.clientX - r.left) / r.width - 0.5;
    look.y = (e.clientY - r.top) / r.height - 0.5;
    const s = pick(e);
    hoverS = s;
    canvas.style.cursor = s ? 'pointer' : 'default';
    if (down && s && s !== lastS) {
      strike(s);
      lastS = s;
    }
  });
  canvas.addEventListener('pointerdown', (e) => {
    audio();
    const s = pick(e);
    if (s) {
      down = true;
      lastS = s;
      strike(s);
      canvas.setPointerCapture(e.pointerId);
    }
  });
  canvas.addEventListener('pointerup', () => {
    down = false;
    lastS = null;
  });
  canvas.addEventListener('pointerleave', () => {
    hoverS = null;
  });
  let vis = true;
  new IntersectionObserver((es) => {
    vis = es[0].isIntersecting;
  }).observe(canvas);
  const rot = { x: 0, y: 0 };
  let last = 0,
    sampled = 0,
    slowFrames = 0;
  function loop(now = performance.now()) {
    requestAnimationFrame(loop);
    if (!vis) return;
    if (LITE) {
      const dt = now - last;
      if (dt < 31) return; // 30 fps como máximo
      if (!still && now - t0 > 600 && sampled < 30) {
        sampled++;
        if (dt > 55) slowFrames++;
        if (sampled === 30 && slowFrames > 15) {
          // Va lento: se queda quieta, ya en su pose final (sin cortar la entrada a medias).
          still = true;
          t0 = now - 2000;
          wakeUntil = now + 120;
        }
      }
      if (still && now > wakeUntil) return;
      last = now;
    }
    const t = (now - t0) / 1000,
      intro = Math.min(1, t / 1.8),
      e = 1 - Math.pow(1 - intro, 3),
      sc = Math.min(1, scrollY / innerHeight);
    const ty = (reduce ? 0 : Math.sin(t * 0.35) * 0.22) + look.x * 0.5 + sc * 0.9,
      tx = -0.55 + look.y * 0.3 - sc * 0.25;
    rot.y += (ty - rot.y) * 0.06;
    rot.x += (tx - rot.x) * 0.06;
    gtrG.rotation.set(rot.x, rot.y + (1 - e) * 1.6, 0.62 + (wide ? 0 : 0.2));
    gtrG.position.z = (1 - e) * -30;
    for (const s in strings) {
      const q = strings[s];
      q.amp *= 0.955;
      const k = 1 + q.amp * 2.4 + (hoverS == s ? 0.6 : 0);
      q.m.scale.set(k, 1, k);
      q.mat.emissive.set(q.amp > 0.02 ? COL[s] : '#000');
      q.mat.emissiveIntensity = q.amp * 1.6;
    }
    if (!reduce) {
      const p = pg.attributes.position.array;
      for (let i = 0; i < pn; i++) {
        p[i * 3 + 1] += 0.012;
        if (p[i * 3 + 1] > 30) p[i * 3 + 1] = -30;
      }
      pg.attributes.position.needsUpdate = true;
    }
    R.render(scene, camera);
  }
  loop();
}
