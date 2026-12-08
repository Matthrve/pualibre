# Cambios

## 0.5.1 · 2026-12-08

### Documentación

- README al día: capturas nuevas (portada, lección, práctica en escritorio y en el móvil), sección «Cómo funciona por dentro» y sección de calidad.
- Guía nueva para escribir lecciones: `docs/LECCIONES.md`.
- Capturas comprimidas: la de la portada baja de 1,1 MB a 120 KB.

### Correcciones

- «Re mayor y tu primera progresión»: el consejo para cambiar de acorde decía que de Sol a Mi menor el dedo 2 solo cambia de cuerda, pero también cambia de traste. Ahora usa Mi menor → Do, donde sí es exacto.

## 0.5.0 · 2026-12-08

Práctica cómoda en el móvil y portada más ligera. La versión de escritorio se ve igual que antes: se comparó página por página, píxel a píxel.

### Móvil

- **Práctica compacta**: una sola fila con «Ajustes», «Ejemplo» y el botón de empezar. «Ajustes» resume el modo, el ritmo y el tempo, y al tocarlo despliega todas las opciones.
- Al empezar, los ajustes se pliegan y la práctica sube a la vista. En vertical caben la tablatura, el mástil y la nota siguiente; en horizontal, la tablatura y el mástil.
- Cabeza de la guitarra más pequeña: en vertical se ve un traste más.
- Botones y enlaces de al menos 44 px en pantallas táctiles.

### Rendimiento

- El mástil y la tablatura ya no se dibujan cuando no estás en una lección.
- En móvil, la guitarra 3D arranca cuando la página ya responde, usa menos resolución y 30 fps. Si el teléfono va lento, se queda quieta y solo se mueve al tocarla.
- En el peor caso medido (CPU 4× más lenta y sin tarjeta gráfica), la portada pasa de 6 a 60 fps y la primera pintura en móvil baja de 2,1 s a 1,5 s.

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
