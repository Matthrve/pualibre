# Cambios

## 0.2.0 · 2026-12-01

Versión de base sólida: el alumno ve casi lo mismo, pero el código es más seguro, ordenado y probado.

### Seguridad y privacidad

- Three.js se sirve desde el propio repositorio en vez de un CDN.
- Política de seguridad de contenido (CSP): solo se ejecutan scripts del propio sitio.
- El micrófono se apaga al salir de la lección o del afinador, y la app explica que el audio no sale del navegador.
- El progreso guardado se valida al cargarlo: un dato dañado ya no rompe la interfaz ni borra la racha.

### Calidad del código

- `app.js` se divide en módulos ES por responsabilidad.
- Los umbrales de la detección y la calificación se reúnen en `js/config.js`.
- ESLint y Prettier; los errores ya no se silencian.
- 170 pruebas unitarias con Vitest y CI en GitHub Actions.
- Se borró el CSS sin uso.

### Cambio para quien desarrolla

- La app ya no abre con doble clic en `index.html`: usa un servidor local (Live Server o `npx serve`). La versión publicada no cambia.

## 0.1.0 · 2026-11-30

Primera versión publicada: 22 lecciones en 7 niveles, voz, mástil interactivo, detección por micrófono, afinador, racha y guitarra 3D.
