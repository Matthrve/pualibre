# PúaLibre 🎸

[![CI](https://github.com/Matthrve/pualibre/actions/workflows/ci.yml/badge.svg)](https://github.com/Matthrve/pualibre/actions/workflows/ci.yml)

**Aprende guitarra eléctrica tocando, no solo mirando.** Una escuela de guitarra gratuita, en español y de código abierto, que corre en el navegador: lecciones explicadas con voz, un mástil interactivo y un micrófono que escucha tu guitarra real.

![Portada de PúaLibre con la guitarra 3D](docs/captura-inicio.png)

## Qué incluye

- **Páginas propias** para cada nivel y cada lección (`#nivel-2`, `#leccion-power`…), con migas de pan y botones atrás/adelante del navegador.
- **Ruta de 11 niveles y 42 lecciones**: partes de la guitarra, el ampli, postura y púa, afinación, tablatura, púa alterna, acordes abiertos (Mi menor, La menor, Do, Sol, Re), rasgueo en corcheas y semicorcheas, power chords, palm muting y galope, acordes con cejilla (Fa, Si menor, formas móviles), hammer-on y pull-off, slides, bends, notas del mástil, escalas, intervalos, acordes de una tonalidad, oído, blues de 12 compases, licks, frases de solo, las cinco cajas de la pentatónica, improvisación sobre una base, legato, tapping y sweep picking.
- **Explicación con voz**: al abrir una lección, la voz del navegador la lee paso a paso con subtítulos, mientras el mástil o la figura resaltan lo que se explica.
- **Mástil interactivo**: recórrelo con el ratón, haz clic en una cuerda para tocarla o arrastra para rasguear.
- **Detección de notas por micrófono**: en el modo «A mi ritmo» el ejercicio espera a que toques la nota correcta; en «Con tempo» evalúa la nota y el momento. En las lecciones de rasgueo cuenta los golpes.
- **Base para improvisar**: un blues en La, Mi o Sol, a tres tempos, que suena de fondo mientras el mástil muestra la escala y el micrófono marca qué notas encajan.
- **Ejercicios de oído**: la app toca una nota o un intervalo y lo buscas en la guitarra sin verlo escrito.
- **Pensada también para el móvil**: en pantallas pequeñas la práctica se compacta para que la tablatura y el mástil quepan en pantalla, en vertical y en horizontal.
- **Accesible con teclado**: el mástil se toca con las flechas y Espacio, y los textos cumplen el contraste AA.
- **Guitarra 3D** en la portada (Three.js) que puedes rasguear.
- **Sonido de guitarra eléctrica** sintetizado (cuerda pulsada Karplus-Strong + simulación de ampli limpio o crunch).
- **Afinador** con aguja, **rachas diarias**, XP y meta del día (guardados en el navegador).

![Estudio de práctica](docs/captura-practica.png)

## Cómo usarlo

**Para practicar:** abre la versión publicada, https://matthrve.github.io/pualibre/, en Chrome, Edge o Firefox, y permite el micrófono cuando el navegador lo pida. El audio se analiza en tu navegador: nunca se graba ni se envía.

**Para desarrollar:** el código usa módulos de JavaScript, que los navegadores no cargan desde un archivo abierto con doble clic. Ábrelo con un servidor local:

- En VS Code, instala la extensión **Live Server** y pulsa **Go Live**, o
- en una terminal, dentro de la carpeta del proyecto: `npx serve`.

Herramientas de desarrollo (requieren [Node.js](https://nodejs.org/)):

```bash
npm install          # instala ESLint, Prettier y Vitest
npm test             # pruebas unitarias
npm run lint         # revisa el código
npm run format       # formatea el código
```

## Estructura

```
index.html            Página principal (incluye la política de seguridad de contenido)
css/styles.css        Estilos
js/main.js            Punto de entrada: arranca la app y el bucle de dibujo
js/config.js          Umbrales de detección y calificación, constantes musicales
js/lessons.js         Contenido: lecciones, niveles y figuras SVG
js/catalog.js         Convierte las lecciones al formato que usa la práctica
js/state.js           Estado compartido y progreso del alumno
js/store.js           Guardado y validación del progreso, cálculo de la racha
js/pitch.js           Detección de la nota (autocorrelación)
js/onset.js           Detección de golpes para el rasgueo
js/scale.js           Escala de blues y grados del blues de 12 compases
js/jam.js             Base para improvisar y conteo de notas en la escala
js/audio.js           Sonido de guitarra, ampli virtual y micrófono
js/neck.js            Mástil interactivo
js/strip.js           Tablatura y pentagrama que avanzan
js/practice.js        Ejercicios: modos «A mi ritmo» y «Con tempo», resultados
js/lesson.js          Página de lección: voz, figuras y pasos
js/pages.js           Ruta, páginas de nivel, racha y navegación
js/tuner.js           Afinador
js/guitar3d.js        Guitarra 3D de la portada
vendor/three/         Three.js r128 (licencia MIT)
tests/                Pruebas unitarias (Vitest)
docs/                 Capturas para este README
```

Para **agregar una lección**, añade un bloque `add('id', {...})` en `js/lessons.js` y su id a la lista de un nivel en `LEVELS`. Las notas se escriben como `[pulso, cuerda, traste]`. Las pruebas comprueban que cada lección tenga un formato válido.

## Tecnologías

HTML, CSS y JavaScript con módulos ES, sin frameworks ni compilación · Web Audio API · Web Speech API · Canvas 2D · Three.js r128 · Vitest, ESLint y Prettier.

## Cómo contribuir

1. Crea una rama a partir de `main`.
2. Haz tus cambios y ejecuta `npm run format`, `npm run lint` y `npm test`.
3. Abre un pull request: el CI repite esas tres comprobaciones.

Las ideas de lecciones nuevas son bienvenidas como _issues_.

## Seguridad y privacidad

- El audio del micrófono se procesa en el navegador; no se graba ni se envía, y el micrófono se apaga al salir de la lección.
- No hay cuentas ni servidor: el progreso se guarda solo en tu navegador.
- La página declara una política de seguridad de contenido (CSP) y no carga scripts de terceros.

## Sobre el contenido

Todos los ejercicios son originales. Las canciones conocidas solo se mencionan y enlazan a tutoriales externos; no se reproducen sus tablaturas.

## Licencia

MIT. Úsalo, modifícalo y compártelo libremente.
