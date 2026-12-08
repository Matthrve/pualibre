# Cómo escribir una lección

Todo el contenido vive en `js/lessons.js`. Una lección es una llamada a `add` y aparece en la ruta cuando su id está en la lista de un nivel en `LEVELS`. No hace falta tocar ningún otro archivo: la página, la voz, el mástil, la tablatura y la práctica salen de estos datos.

Después de cualquier cambio, `npm test` revisa el formato de todas las lecciones y buena parte de su teoría (ver [Lo que comprueban las pruebas](#lo-que-comprueban-las-pruebas)).

## Ejemplo mínimo

```js
add('mi-riff', {
  title: 'Mi primer riff',
  kind: 'ejercicio',
  dur: '5 min',
  bpm: 70,
  goal: 'Tocar cuatro notas en la sexta cuerda a tiempo.',
  yt: 'riff+facil+guitarra+electrica',
  notes: [
    [0, 6, 0],
    [1, 6, 3],
    [2, 6, 5],
    [3, 6, 3],
  ],
  steps: [
    ['Toca la sexta cuerda al aire.', { s: [6] }],
    ['Ahora los trastes 3 y 5, con los dedos 1 y 3.', { p: [[6, 3], [6, 5]] }],
  ],
  songs: [['Nombre', 'Artista', 'Por qué sirve de ejemplo.', 'busqueda+en+youtube']],
});
```

Y su id en un nivel:

```js
{ t: 'Bases', sub: 'Púa, araña y primer riff', c: ['#…', '#…'], ids: ['pua', 'arana', 'riff', 'mi-riff'] },
```

## Campos de la lección

| Campo   | Obligatorio      | Qué es |
| ------- | ---------------- | ------ |
| `title` | sí               | Título de la página. |
| `kind`  | sí               | `'ejercicio'` (con notas para practicar) o `'teoria'` (sin notas; se marca como completada con un botón). |
| `dur`   | sí               | Duración orientativa, por ejemplo `'8 min'`. |
| `goal`  | sí               | Una frase con lo que se logra. |
| `steps` | sí               | Pasos de la explicación con voz (ver abajo). |
| `yt`    | sí               | Términos de búsqueda de YouTube, unidos con `+`, para el botón «Video en YouTube». |
| `notes` | en ejercicios    | Notas del ejercicio (ver abajo). |
| `bpm`   | en ejercicios    | Tempo inicial. |
| `fig`   | no               | Nombre de una figura de `FIGS` que se muestra junto a los pasos. |
| `songs` | no               | Canciones de ejemplo: `[título, artista, descripción, búsqueda de YouTube]`. Solo se enlazan; nunca se copian tablaturas. |
| `jam`   | no               | Muestra «Base para improvisar». `true` es La; también `'E'` (Mi) o `'G'` (Sol). |
| `action`| no               | Botón extra: `{ label: 'Abrir el afinador', href: '#afinador' }`. |

## Pasos

Cada paso es `[texto, opciones]`. La voz lee el texto y, mientras tanto, el mástil o la figura resaltan lo que indican las opciones:

- `s: [6, 5]`: ilumina cuerdas enteras.
- `p: [[5, 3], [4, 2]]`: marca posiciones `[cuerda, traste]` y mueve el mástil hasta ellas. Con tres posiciones o menos, además suenan.
- `fig: [1, 2]`: resalta esos puntos de la figura de la lección.

Escribe los textos para ser escuchados: frases cortas, números en palabras cuando se lean mejor así («traste dos»), sin símbolos que la voz no sepa leer.

## Notas

Cada nota es `[pulso, cuerda, traste, opciones]`. El pulso empieza en 0 y cuenta en negras: `0.5` es una corchea después y `0.25` una semicorchea. Las cuerdas van de 1 (Mi agudo) a 6 (Mi grave). Las opciones son todas optativas:

| Opción  | Para qué sirve |
| ------- | -------------- |
| `lab`   | Texto de la nota en la tablatura y el mástil (por defecto, el traste). Por ejemplo `'PM'`, `'b3'` o `'IV'`. |
| `bend`  | Semitonos que sube un bend; la nota que se espera es la de llegada. |
| `shape` | Otras posiciones que suenan a la vez (power chords y rasgueos). En la guitarra de pantalla vale cualquiera de ellas. |
| `hold`  | Dedos que se dejan pisados mientras suena la nota (arpegios de acordes). Solo se dibujan; no cuentan para acertar. |
| `chord` | Nombre del acorde, que se muestra en la tablatura y en la tarjeta de la nota. |
| `strum` | `'d'` o `'u'`: rasgueo hacia abajo o hacia arriba. El micrófono cuenta el golpe en lugar de la nota. |
| `ear`   | Ejercicio de oído: `{ hint, range, before }`. La nota se esconde y suena como pregunta. `hint` dice dónde buscarla, `range` son los trastes `[desde, hasta]` de esa cuerda y `before` las notas de referencia que suenan antes, si las hay. |
| `oct`   | Acepta la misma nota en cualquier octava. |

Para los acordes hay ayudas en `lessons.js`, así que no hace falta escribir nota por nota:

- `arp(pulso, 'Am', [5, 4, 3, 2])`: arpegio de La menor por esas cuerdas, una nota por pulso, con el resto del acorde pisado a la vista.
- `pattern(['G', 'D'], [[0, 'd'], [1, 'd'], [1.5, 'u']])`: un compás por acorde con ese patrón de rasgueo.

Los acordes disponibles están en `CHORDS`. Para añadir uno, escribe sus posiciones de grave a agudo y el dedo de cada cuerda pisada. Si el dedo 1 pisa varias cuerdas en el mismo traste, el diagrama lo dibuja como cejilla.

## Figuras

Una figura es una función de `FIGS` que devuelve un SVG. Las partes que un paso puede resaltar van dentro de `<g class="hs" data-h="N">`, y `LEGEND` tiene un texto por cada `N`, en orden. Para diagramas de acordes, `chordBox('Am', x, y, { h: 1 })` dibuja uno ya listo.

## Lo que comprueban las pruebas

`tests/lessons.test.js` falla si:

- una lección no está en exactamente un nivel, o le falta título, objetivo, duración o pasos;
- una lección de ejercicio no tiene notas (o una de teoría sí las tiene);
- una nota usa una cuerda o un traste que no existe, o las notas no avanzan en el tiempo;
- un paso resalta un punto que la figura no tiene;
- los términos de `yt` tienen algo más que letras, números y `+`, o una canción no trae sus cuatro datos;
- una posición de un acorde no pertenece a ese acorde, o un rasgueo no trae el acorde completo o cae demasiado cerca del anterior para el detector;
- una nota de oído queda fuera de la zona que anuncia, o una base usa una tonalidad que no existe.

También revisa la teoría de las lecciones que la tienen: las cajas de la pentatónica, la distancia de cada intervalo y la nota de cada grado de la tonalidad. Si añades teoría nueva, añade también su prueba.
