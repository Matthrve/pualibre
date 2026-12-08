# Cambios

## 0.4.0 · 2026-12-07

Más contenido: de 30 a 42 lecciones y de 9 a 11 niveles.

### Lecciones nuevas

- **Acordes con cejilla** (nivel nuevo): Fa mayor, Si menor y formas móviles (Fa, Sol, La menor y Do). Los diagramas dibujan la cejilla y el traste donde empieza el acorde.
- **Ritmo y rasgueo**: rasgueo en semicorcheas.
- **Acordes de rock**: el galope con palm mute.
- **Teoría aplicada**: intervalos y los acordes de una tonalidad.
- **Oído** (nivel nuevo): encontrar notas e intervalos de oído.
- **Improvisación**: cajas 2 a 5 de la pentatónica, con un mapa de las cinco cajas, y blues en Mi con cuerdas al aire.

### Funciones nuevas

- **Modo oído**: la nota se esconde en el mástil, la tablatura y el pentagrama, y suena como pregunta. Se repite al fallar o con «Repetir sonido». El micrófono no escucha mientras suena la pregunta.
- **Base para improvisar** en La, Mi o Sol y a 70, 90 o 110 BPM. El mapa de la escala sigue a la tonalidad.

### Correcciones

- Las etiquetas de las figuras que debían ir alineadas a la izquierda o a la derecha salían centradas y a veces cortadas.

### Pruebas

- 510 pruebas unitarias. Comprueban también la teoría: notas de cada caja, distancia de cada intervalo, nota de cada grado y notas de los acordes con cejilla.

## 0.3.0 · 2026-12-07

Más lecciones: de 22 a 30, en 9 niveles, y ahora también acordes, ritmo e improvisación con base.

### Lecciones nuevas

- **Nivel 2 · Acordes abiertos**: Mi menor y La menor, Do y Sol, Re y la progresión I–V–vi–IV. Diagramas de acordes con dedos numerados; el ejercicio es un arpegio que el micrófono revisa nota a nota.
- **Nivel 3 · Ritmo y rasgueo**: negras y corcheas, el patrón ↓ ↓↑ ↑↓↑ y cambios de acorde a tiempo. Aquí el micrófono cuenta golpes en lugar de notas.
- **Avanzado · Sweep picking** sobre La menor en 3 y 5 cuerdas.
- **Improvisación · Improvisa sobre una base**.

### Funciones nuevas

- **Base para improvisar**: un blues de 12 compases en La con batería, bajo y acordes, sintetizado en el navegador. Con el micrófono, cada nota se marca como dentro o fuera de la escala y al final se ve el porcentaje. Está en la pentatónica, el blues, los licks, pregunta y respuesta y la lección de improvisación.
- **Detector de golpes** (`js/onset.js`) para el rasgueo.
- **Mástil con teclado**: flechas para elegir cuerda y traste, Espacio para tocar, 1–6 para tocar una cuerda; un lector de pantalla anuncia la nota.

### Accesibilidad

- Contraste AA: el naranja de botones y enlaces pasa a `#d93a1c` y los grises secundarios a `#9a9aa8`. axe no encuentra infracciones WCAG 2 AA; Lighthouse da 98–100 en accesibilidad.

### Pruebas

- 360 pruebas unitarias. Ahora se comprueba también que cada posición de cada acorde pertenezca al acorde, el detector de golpes y la escala de blues.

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
