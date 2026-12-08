# PúaLibre 🎸

[![CI](https://github.com/Matthrve/pualibre/actions/workflows/ci.yml/badge.svg)](https://github.com/Matthrve/pualibre/actions/workflows/ci.yml)

**Aprende guitarra eléctrica tocando, no solo mirando.** Una escuela de guitarra gratuita, en español y de código abierto, que corre en el navegador: lecciones explicadas con voz, un mástil interactivo y un micrófono que escucha tu guitarra real.

**Pruébala:** https://matthrve.github.io/pualibre/

![Portada de PúaLibre con la guitarra 3D](docs/captura-inicio.jpg)

## Qué incluye

- **Ruta de 11 niveles y 42 lecciones**, con una página propia para cada nivel y cada lección (`#nivel-2`, `#leccion-power`…): partes de la guitarra, el ampli, postura y púa, afinación, tablatura, púa alterna, acordes abiertos, rasgueo en corcheas y semicorcheas, power chords, palm muting y galope, acordes con cejilla, hammer-on y pull-off, slides, bends, notas del mástil, escalas, intervalos, acordes de una tonalidad, oído, blues de 12 compases, licks, frases de solo, las cinco cajas de la pentatónica, improvisación sobre una base, legato, tapping y sweep picking.
- **Explicación con voz**: al abrir una lección, la voz del navegador la lee paso a paso con subtítulos, mientras el mástil o la figura resaltan lo que se explica.
- **Detección por micrófono**: en «A mi ritmo» el ejercicio espera a que toques la nota correcta; en «Con tempo» evalúa la nota y el momento. En las lecciones de rasgueo cuenta los golpes.
- **Mástil interactivo**: se toca con el ratón, con el dedo o con el teclado, y se puede rasguear arrastrando.
- **Base para improvisar**: un blues en La, Mi o Sol, a tres tempos, que suena de fondo mientras el mástil muestra la escala y el micrófono marca qué notas encajan.
- **Ejercicios de oído**: la app toca una nota o un intervalo y lo buscas en la guitarra sin verlo escrito.
- **Diagramas y figuras** interactivas: acordes (con cejilla), rasgueos, las cinco cajas de la pentatónica, intervalos y grados.
- **Sonido de guitarra eléctrica** sintetizado, con ampli limpio o crunch, y una **guitarra 3D** en la portada que puedes rasguear.
- **Afinador**, **rachas diarias**, XP y meta del día, guardados en el navegador.

![Una lección: diagramas de acordes y pasos explicados con voz](docs/captura-leccion.png)

<p>
  <img src="docs/captura-practica.png" alt="Práctica en escritorio: tablatura, pentagrama y mástil" width="66%" />
  <img src="docs/captura-movil.png" alt="Práctica en el móvil: rasgueo con flechas" width="30%" />
</p>

## Cómo usarlo

**Para practicar:** abre https://matthrve.github.io/pualibre/ en un navegador actual (las pruebas automáticas usan Chrome) y permite el micrófono cuando el navegador lo pida. Funciona en el ordenador y en el móvil: en pantallas pequeñas la práctica se compacta para que la tablatura y el mástil quepan en pantalla, en vertical y en horizontal.

- Con el micrófono, usa auriculares si puedes: así el micrófono oye tu guitarra y no el sonido de la app.
- En iPhone, si no oyes nada, revisa el interruptor de silencio: puede silenciar el sonido de las páginas web.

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

## Cómo funciona por dentro

- **Sin servidor ni compilación.** HTML, CSS y módulos de JavaScript servidos tal cual desde GitHub Pages. No hay cuentas: el progreso vive en el `localStorage` del navegador y se valida al cargarlo.
- **Sonido de guitarra.** Cada cuerda se sintetiza con el algoritmo Karplus-Strong (una línea de retardo con filtro que imita una cuerda pulsada) y pasa por un ampli simulado con distorsión suave, filtros y reverberación, todo con la Web Audio API.
- **Detección de notas.** El micrófono se analiza en el navegador con autocorrelación: se busca el retardo con el que la señal más se parece a sí misma, que da la frecuencia fundamental, y se convierte a nota. Una nota cuenta cuando se mantiene estable unas lecturas, con tolerancia de ±0,6 semitonos.
- **Detección de rasgueos.** Para los acordes no se mira la altura, sino el volumen: un golpe es un salto brusco sobre el mínimo de las últimas lecturas, y solo cuenta cuando el volumen ya había empezado a bajar, para no contar dos veces el mismo ataque.
- **Ejercicios de oído.** Mientras suena la pregunta, el micrófono deja de escuchar, para no confundir el altavoz con la guitarra.
- **Rendimiento.** El mástil y la tablatura se dibujan en Canvas 2D solo cuando están a la vista. En el móvil, la guitarra 3D arranca cuando la página ya responde, usa menos resolución y se queda quieta si el teléfono va lento.
- **El contenido son datos.** Las 42 lecciones son datos en `js/lessons.js`; la página, la voz, el mástil, la tablatura y la práctica salen de ellos. Las pruebas comprueban el formato y buena parte de la teoría: que cada acorde dé sus notas, que cada intervalo esté a su distancia y que cada caja de la pentatónica use solo notas de la escala.

## Estructura

```
index.html            Página principal (incluye la política de seguridad de contenido)
css/styles.css        Estilos
js/main.js            Punto de entrada: arranca la app y el bucle de dibujo
js/config.js          Umbrales de detección y calificación, constantes musicales
js/lessons.js         Contenido: lecciones, niveles, acordes y figuras SVG
js/catalog.js         Convierte las lecciones al formato que usa la práctica
js/state.js           Estado compartido y progreso del alumno
js/store.js           Guardado y validación del progreso, cálculo de la racha
js/pitch.js           Detección de la nota (autocorrelación)
js/onset.js           Detección de golpes para el rasgueo
js/scale.js           Escala de blues, grados del blues y tonalidades de la base
js/jam.js             Base para improvisar y conteo de notas en la escala
js/audio.js           Sonido de guitarra, ampli virtual y micrófono
js/neck.js            Mástil interactivo
js/strip.js           Tablatura y pentagrama que avanzan
js/practice.js        Ejercicios: «A mi ritmo», «Con tempo», oído y resultados
js/lesson.js          Página de lección: voz, figuras y pasos
js/pages.js           Ruta, páginas de nivel, racha y navegación
js/tuner.js           Afinador
js/guitar3d.js        Guitarra 3D de la portada
vendor/three/         Three.js r128 (licencia MIT)
tests/                Pruebas unitarias (Vitest)
docs/LECCIONES.md     Guía para escribir lecciones
docs/                 Capturas para este README
```

Para **agregar una lección**, consulta [docs/LECCIONES.md](docs/LECCIONES.md): explica todos los campos, cómo escribir acordes, rasgueos y ejercicios de oído, y qué revisan las pruebas.

## Calidad

- **510 pruebas unitarias** (Vitest) sobre la detección de notas y golpes, el guardado del progreso, la configuración y el contenido de todas las lecciones.
- **ESLint** y **Prettier** en cada cambio; GitHub Actions repite las tres comprobaciones.
- **Accesibilidad**: sin infracciones WCAG 2 AA según axe, y 98–100 en Lighthouse. El mástil se toca con el teclado y un lector de pantalla anuncia cada nota.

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
