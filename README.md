# PúaLibre 🎸

**Aprende guitarra eléctrica tocando, no solo mirando.** Una escuela de guitarra gratuita, en español y de código abierto, que corre en el navegador: lecciones explicadas con voz, un mástil interactivo y un micrófono que escucha tu guitarra real.

![Portada de PúaLibre con la guitarra 3D](docs/captura-inicio.png)

## Qué incluye

- **Páginas propias** para cada nivel y cada lección (`#nivel-2`, `#leccion-power`…), con migas de pan y botones atrás/adelante del navegador.
- **Ruta de 7 niveles y 22 lecciones**: partes de la guitarra, el ampli, postura y púa, afinación, tablatura, púa alterna, power chords, palm muting, hammer-on y pull-off, slides, bends, notas del mástil, escalas, blues de 12 compases, licks, frases de solo, legato y tapping.
- **Explicación con voz**: al abrir una lección, la voz del navegador la lee paso a paso con subtítulos, mientras el mástil o la figura resaltan lo que se explica.
- **Mástil interactivo**: recórrelo con el ratón, haz clic en una cuerda para tocarla o arrastra para rasguear.
- **Detección de notas por micrófono**: en el modo «A mi ritmo» el ejercicio espera a que toques la nota correcta; en «Con tempo» evalúa la nota y el momento.
- **Guitarra 3D** en la portada (Three.js) que puedes rasguear.
- **Sonido de guitarra eléctrica** sintetizado (cuerda pulsada Karplus-Strong + simulación de ampli limpio o crunch).
- **Afinador** con aguja, **rachas diarias**, XP y meta del día (guardados en el navegador).

![Estudio de práctica](docs/captura-practica.png)

## Cómo usarlo

No necesita instalación ni servidor. Abre `index.html` con doble clic en Chrome, Edge o Brave y permite el micrófono cuando el navegador lo pida.

> El micrófono solo funciona si la página se abre desde un archivo local, `localhost` o una dirección `https` (por ejemplo, GitHub Pages).

## Estructura

```
index.html          Página principal
css/styles.css      Estilos
js/lessons.js       Contenido: lecciones, niveles y figuras SVG
js/app.js           Lógica: audio, micrófono, mástil, práctica, progreso
js/guitar3d.js      Guitarra 3D de la portada
docs/               Capturas para este README
```

Para **agregar una lección**, añade un bloque `add('id', {...})` en `js/lessons.js` y su id a la lista de un nivel en `LEVELS`. Las notas se escriben como `[pulso, cuerda, traste]`.

## Tecnologías

HTML, CSS y JavaScript sin frameworks · Web Audio API · Web Speech API · Canvas 2D · Three.js r128.

## Sobre el contenido

Todos los ejercicios son originales. Las canciones conocidas solo se mencionan y enlazan a tutoriales externos; no se reproducen sus tablaturas.

## Licencia

MIT. Úsalo, modifícalo y compártelo libremente.
