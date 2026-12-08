import { BASE as BASE_MIDI } from './config.js';

/* PúaLibre · contenido de las lecciones
   Cada lección: título, nivel, tipo (teoria | ejercicio), duración, objetivo,
   pasos narrados (texto + qué resaltar) y, si es ejercicio, notas [pulso, cuerda, traste, opciones].
   Resaltados: s = cuerdas, p = posiciones [cuerda, traste], fig = puntos de la figura. */
const L = {};
const add = (id, o) => {
  o.id = id;
  L[id] = o;
};

/* ---------- Preparación ---------- */
add('partes', {
  title: 'Partes de la guitarra eléctrica',
  kind: 'teoria',
  dur: '4 min',
  fig: 'parts',
  goal: 'Reconocer cada pieza de tu guitarra y para qué sirve.',
  yt: 'partes+de+la+guitarra+electrica',
  steps: [
    [
      'Esta es una guitarra eléctrica de cuerpo macizo. El cuerpo casi no amplifica el sonido: de eso se encargan las pastillas y el amplificador.',
      { fig: [1] },
    ],
    [
      'El mástil une el cuerpo con el clavijero. Encima va el diapasón, la madera donde pisas las notas.',
      { fig: [2] },
    ],
    [
      'Los trastes son las barras metálicas del diapasón. Cada traste sube la nota medio tono.',
      { fig: [3] },
    ],
    [
      'En el clavijero están las clavijas. Al girarlas tensas o aflojas cada cuerda para afinarla.',
      { fig: [4] },
    ],
    [
      'La cejuela guía las cuerdas al comienzo del mástil. Desde ahí vibran las cuerdas al aire.',
      { fig: [5] },
    ],
    [
      'Las pastillas son imanes que captan la vibración de las cuerdas. La del puente suena más brillante y la del mástil, más cálida.',
      { fig: [6] },
    ],
    [
      'El puente sujeta las cuerdas al cuerpo y permite ajustar su altura y su afinación.',
      { fig: [7] },
    ],
    [
      'Con el selector eliges qué pastillas suenan, y con las perillas controlas el volumen y el tono.',
      { fig: [8, 9] },
    ],
    [
      'Por el jack conectas el cable al amplificador. Algunas guitarras traen una palanca de vibrato para ondular la nota.',
      { fig: [10, 11] },
    ],
  ],
});
add('ampli', {
  title: 'El amplificador y tu sonido',
  kind: 'teoria',
  dur: '4 min',
  fig: 'amp',
  goal: 'Entender las perillas del ampli y encontrar un buen sonido para practicar.',
  yt: 'como+usar+amplificador+guitarra+electrica+principiantes',
  steps: [
    [
      'La guitarra eléctrica casi no suena sola: necesita un amplificador. El cable va del jack de la guitarra a la entrada del ampli.',
      { fig: [1] },
    ],
    [
      'La ganancia decide cuánta distorsión hay: poca para un sonido limpio, mucha para rock y metal.',
      { fig: [2] },
    ],
    [
      'Graves, medios y agudos ecualizan el tono. Para empezar, déjalos en el centro.',
      { fig: [3] },
    ],
    [
      'El volumen maestro controla qué tan fuerte suena todo. Súbelo poco a poco para cuidar tus oídos.',
      { fig: [4] },
    ],
    [
      'Muchos amplis tienen dos canales: limpio y distorsión. Pruébalo aquí con los botones Limpio y Crunch y toca una cuerda en el mástil.',
      { fig: [5] },
    ],
  ],
});
add('postura', {
  title: 'Cómo sostener la guitarra y la púa',
  kind: 'teoria',
  dur: '5 min',
  fig: 'hands',
  goal: 'Una postura relajada que te deje tocar sin tensión ni dolor.',
  yt: 'como+agarrar+la+pua+y+postura+guitarra+electrica',
  steps: [
    [
      'Siéntate con la espalda recta y apoya el cuerpo de la guitarra en tu pierna derecha. El mástil apunta un poco hacia arriba.',
      {},
    ],
    [
      'Los dedos de la mano izquierda se numeran: índice uno, medio dos, anular tres y meñique cuatro. Así aparecen en las lecciones.',
      { fig: [1] },
    ],
    [
      'El pulgar va detrás del mástil, más o menos a la altura del dedo medio. No aprietes el mástil como si fuera un martillo.',
      { fig: [2] },
    ],
    [
      'Toma la púa entre la yema del pulgar y el costado del índice, con la punta mirando hacia las cuerdas.',
      { fig: [3] },
    ],
    [
      'Deja asomar solo dos o tres milímetros de púa. Menos púa significa más control.',
      { fig: [4] },
    ],
    [
      'Pisa con la punta de los dedos, justo detrás del traste. Si escuchas un zumbido, acércate más al traste o presiona un poco más.',
      { p: [[3, 2]] },
    ],
  ],
});
add('afinar', {
  title: 'Afina tu guitarra',
  kind: 'ejercicio',
  dur: '5 min',
  bpm: 60,
  goal: 'Afinar las seis cuerdas y comprobar que la app las reconoce.',
  yt: 'como+afinar+guitarra+electrica+afinador',
  action: { label: 'Abrir el afinador', href: '#afinador' },
  notes: [
    [0, 6, 0],
    [1, 5, 0],
    [2, 4, 0],
    [3, 3, 0],
    [4, 2, 0],
    [5, 1, 0],
  ],
  steps: [
    [
      'La afinación estándar, de la sexta a la primera cuerda, es: Mi, La, Re, Sol, Si y Mi.',
      { s: [6, 5, 4, 3, 2, 1] },
    ],
    [
      'Abre el afinador de esta página, toca una cuerda al aire y gira su clavija hasta que la aguja quede en el centro.',
      {},
    ],
    [
      'Si la aguja se va a la izquierda, la cuerda está baja: tensa. Si se va a la derecha, está alta: afloja.',
      {},
    ],
    [
      'Afina siempre subiendo hacia la nota. Si te pasas, afloja un poco y vuelve a subir: así la cuerda no se desafina.',
      {},
    ],
    [
      'Al final toca las seis cuerdas al aire, de la sexta a la primera. Si la app reconoce cada una, estás listo.',
      { s: [6, 5, 4, 3, 2, 1] },
    ],
  ],
});
add('tab', {
  title: 'Cómo leer tablatura',
  kind: 'ejercicio',
  dur: '5 min',
  fig: 'tab',
  bpm: 70,
  goal: 'Leer cualquier tablatura y tocar una melodía corta.',
  yt: 'como+leer+tablatura+guitarra',
  notes: [
    [0, 1, 0],
    [1, 1, 3],
    [2, 1, 5],
    [3, 1, 3],
    [4, 2, 5],
    [5, 2, 3],
    [6, 2, 1],
    [7, 2, 0],
  ],
  steps: [
    [
      'La tablatura dibuja las seis cuerdas como líneas. La de arriba es la primera, la más fina; la de abajo es la sexta.',
      { fig: [1], s: [1, 6] },
    ],
    ['Cada número te dice qué traste pisar en esa cuerda.', { fig: [2] }],
    ['Un cero significa cuerda al aire: la tocas sin pisar nada.', { fig: [3] }],
    ['Se lee de izquierda a derecha, como un texto.', { fig: [4] }],
    ['Si hay números uno encima de otro, esas notas se tocan a la vez.', { fig: [5] }],
    [
      'Ahora lee esta tab y tócala. Empiezas en la primera cuerda al aire.',
      {
        p: [
          [1, 0],
          [1, 3],
          [1, 5],
        ],
      },
    ],
  ],
});

/* ---------- Bases ---------- */
add('pua', {
  title: 'Púa alterna en cuerdas al aire',
  kind: 'ejercicio',
  dur: '6 min',
  bpm: 80,
  goal: 'Alternar la púa abajo y arriba con un ritmo parejo.',
  yt: 'pua+alterna+guitarra+ejercicio+principiantes',
  notes: [
    [0, 6, 0],
    [1, 6, 0],
    [2, 6, 0],
    [3, 6, 0],
    [4, 5, 0],
    [5, 5, 0],
    [6, 5, 0],
    [7, 5, 0],
    [8, 4, 0],
    [9, 4, 0],
    [10, 4, 0],
    [11, 4, 0],
    [12, 3, 0],
    [13, 3, 0],
    [14, 3, 0],
    [15, 3, 0],
  ],
  steps: [
    [
      'La púa alterna es tocar una vez hacia abajo y la siguiente hacia arriba. Es la base para tocar rápido y limpio.',
      {},
    ],
    [
      'Mueve la púa desde la muñeca, no desde el codo. El movimiento es pequeño, como sacudir una gota de agua.',
      {},
    ],
    ['Empieza con cuatro notas en la sexta cuerda: abajo, arriba, abajo, arriba.', { s: [6] }],
    [
      'Luego pasa a la quinta, la cuarta y la tercera. Mantén el mismo ritmo al cambiar de cuerda.',
      { s: [5, 4, 3] },
    ],
  ],
});
add('arana', {
  title: 'Ejercicio 1-2-3-4 (la araña)',
  kind: 'ejercicio',
  dur: '6 min',
  bpm: 70,
  goal: 'Fuerza e independencia en los cuatro dedos.',
  yt: 'ejercicio+1234+guitarra+cromatico',
  notes: [
    [0, 6, 1],
    [1, 6, 2],
    [2, 6, 3],
    [3, 6, 4],
    [4, 5, 1],
    [5, 5, 2],
    [6, 5, 3],
    [7, 5, 4],
    [8, 4, 1],
    [9, 4, 2],
    [10, 4, 3],
    [11, 4, 4],
    [12, 3, 1],
    [13, 3, 2],
    [14, 3, 3],
    [15, 3, 4],
  ],
  steps: [
    [
      'Este ejercicio entrena a los cuatro dedos: un dedo por traste.',
      {
        p: [
          [6, 1],
          [6, 2],
          [6, 3],
          [6, 4],
        ],
      },
    ],
    [
      'Índice en el traste uno, medio en el dos, anular en el tres y meñique en el cuatro.',
      {
        p: [
          [6, 1],
          [6, 2],
          [6, 3],
          [6, 4],
        ],
      },
    ],
    [
      'Deja cada dedo apoyado hasta que lo necesites en otra cuerda. Así ganas fuerza e independencia.',
      {},
    ],
    ['Repite el patrón en la quinta, cuarta y tercera cuerda, con púa alterna.', { s: [5, 4, 3] }],
  ],
});
add('riff', {
  title: 'Tu primer riff en las cuerdas graves',
  kind: 'ejercicio',
  dur: '6 min',
  bpm: 70,
  goal: 'Tocar un riff completo con notas de la pentatónica de Mi menor.',
  yt: 'primer+riff+guitarra+electrica+principiante',
  notes: [
    [0, 6, 0],
    [1, 6, 0],
    [2, 6, 3],
    [3, 6, 5],
    [4, 5, 0],
    [5, 6, 5],
    [6, 6, 3],
    [7, 6, 0],
    [8, 6, 0],
    [9, 6, 0],
    [10, 6, 3],
    [11, 6, 5],
    [12, 5, 2],
    [13, 5, 0],
    [14, 6, 3],
    [15, 6, 0],
  ],
  steps: [
    [
      'Como en una tablatura, la cuerda de abajo es la sexta: el Mi grave, la más gruesa.',
      { s: [6] },
    ],
    ['Justo encima está la quinta cuerda, la de La.', { s: [5] }],
    [
      'En la sexta cuerda tocarás tres notas: al aire, traste tres y traste cinco.',
      {
        p: [
          [6, 0],
          [6, 3],
          [6, 5],
        ],
      },
    ],
    [
      'En la quinta cuerda, solo al aire y en el traste dos.',
      {
        p: [
          [5, 0],
          [5, 2],
        ],
      },
    ],
    [
      'El índice va en los trastes dos y tres, el anular en el cinco. Toca con la púa hacia abajo.',
      {
        p: [
          [6, 3],
          [5, 2],
          [6, 5],
        ],
      },
    ],
  ],
  songs: [
    [
      'Seven Nation Army',
      'The White Stripes',
      'Riff de notas sueltas en las cuerdas graves.',
      'seven+nation+army+guitarra+tutorial',
    ],
    [
      'Smoke on the Water',
      'Deep Purple',
      'Su riff se aprende primero con notas sueltas.',
      'smoke+on+the+water+guitarra+tutorial+facil',
    ],
    [
      'Come As You Are',
      'Nirvana',
      'Riff en la sexta y quinta cuerda.',
      'come+as+you+are+guitarra+tutorial+riff',
    ],
  ],
});

/* ---------- Acordes abiertos ---------- */
/** Posiciones [cuerda, traste] de cada acorde (de grave a agudo) y dedo de cada cuerda pisada. */
const CHORDS = {
  Em: {
    pos: [
      [6, 0],
      [5, 2],
      [4, 2],
      [3, 0],
      [2, 0],
      [1, 0],
    ],
    fing: { 5: 2, 4: 3 },
  },
  Am: {
    pos: [
      [5, 0],
      [4, 2],
      [3, 2],
      [2, 1],
      [1, 0],
    ],
    fing: { 4: 2, 3: 3, 2: 1 },
  },
  C: {
    pos: [
      [5, 3],
      [4, 2],
      [3, 0],
      [2, 1],
      [1, 0],
    ],
    fing: { 5: 3, 4: 2, 2: 1 },
  },
  G: {
    pos: [
      [6, 3],
      [5, 2],
      [4, 0],
      [3, 0],
      [2, 0],
      [1, 3],
    ],
    fing: { 6: 2, 5: 1, 1: 3 },
  },
  D: {
    pos: [
      [4, 0],
      [3, 2],
      [2, 3],
      [1, 2],
    ],
    fing: { 3: 1, 1: 2, 2: 3 },
  },
};
/* Acordes con cejilla: el dedo 1 pisa varias cuerdas en el mismo traste. `label` es el nombre que se muestra. */
Object.assign(CHORDS, {
  F: {
    pos: [
      [6, 1],
      [5, 3],
      [4, 3],
      [3, 2],
      [2, 1],
      [1, 1],
    ],
    fing: { 6: 1, 5: 3, 4: 4, 3: 2, 2: 1, 1: 1 },
  },
  Bm: {
    pos: [
      [5, 2],
      [4, 4],
      [3, 4],
      [2, 3],
      [1, 2],
    ],
    fing: { 5: 1, 4: 3, 3: 4, 2: 2, 1: 1 },
  },
  G3: {
    label: 'G',
    pos: [
      [6, 3],
      [5, 5],
      [4, 5],
      [3, 4],
      [2, 3],
      [1, 3],
    ],
    fing: { 6: 1, 5: 3, 4: 4, 3: 2, 2: 1, 1: 1 },
  },
  Am5: {
    label: 'Am',
    pos: [
      [6, 5],
      [5, 7],
      [4, 7],
      [3, 5],
      [2, 5],
      [1, 5],
    ],
    fing: { 6: 1, 5: 3, 4: 4, 3: 1, 2: 1, 1: 1 },
  },
  C3: {
    label: 'C',
    pos: [
      [5, 3],
      [4, 5],
      [3, 5],
      [2, 5],
      [1, 3],
    ],
    fing: { 5: 1, 4: 3, 3: 3, 2: 3, 1: 1 },
  },
});
const NAME = {
  Em: 'Mi menor',
  Am: 'La menor',
  C: 'Do mayor',
  G: 'Sol mayor',
  D: 'Re mayor',
  F: 'Fa mayor',
  Bm: 'Si menor',
  G3: 'Sol mayor',
  Am5: 'La menor',
  C3: 'Do mayor',
};
const label = (ch) => CHORDS[ch].label || ch;
/** Arpegio: una nota por pulso, con el resto del acorde pisado a la vista. */
const arp = (b0, ch, strings, step = 1) =>
  strings.map((s, k) => {
    const f = CHORDS[ch].pos.find(([q]) => q === s)[1];
    const hold = CHORDS[ch].pos.filter(([q, g]) => q !== s && g > 0);
    return [b0 + k * step, s, f, { hold, chord: label(ch) }];
  });
/** Rasgueo: d = hacia abajo, u = hacia arriba. La nota de referencia es la más grave. */
const strum = (b, ch, dir) => {
  const [root, ...rest] = CHORDS[ch].pos;
  return [
    b,
    root[0],
    root[1],
    { shape: rest, chord: ch, strum: dir, lab: ch + (dir === 'u' ? '↑' : '↓') },
  ];
};
/** Repite un patrón de rasgueo [pulso, dirección] sobre varios acordes, un compás cada uno. */
const pattern = (chords, pat) =>
  chords.flatMap((ch, bar) => pat.map(([b, d]) => strum(bar * 4 + b, ch, d)));

add('em-am', {
  title: 'Mi menor y La menor',
  kind: 'ejercicio',
  dur: '7 min',
  fig: 'chordsA',
  bpm: 60,
  goal: 'Armar tus dos primeros acordes abiertos y hacer sonar cada cuerda limpia.',
  yt: 'acordes+mi+menor+la+menor+guitarra+principiantes',
  notes: [
    ...arp(0, 'Em', [6, 4, 3, 2]),
    ...arp(4, 'Em', [6, 4, 3, 2]),
    ...arp(8, 'Am', [5, 4, 3, 2]),
    ...arp(12, 'Am', [5, 4, 3, 2]),
  ],
  steps: [
    [
      'Un acorde son varias notas que suenan a la vez. Los acordes abiertos mezclan cuerdas pisadas con cuerdas al aire.',
      {},
    ],
    [
      'Así se lee un diagrama de acorde: las líneas verticales son las cuerdas, con la sexta a la izquierda, y las horizontales son los trastes.',
      { fig: [1] },
    ],
    [
      'Mi menor es el más fácil: dedo dos en el traste dos de la quinta cuerda y dedo tres en el traste dos de la cuarta. Las seis cuerdas suenan.',
      {
        fig: [2],
        p: [
          [5, 2],
          [4, 2],
        ],
      },
    ],
    [
      'La menor tiene la misma forma, pero una cuerda más abajo, y suma el dedo uno en el traste uno de la segunda cuerda. La sexta no se toca: por eso lleva una equis.',
      {
        fig: [3],
        p: [
          [4, 2],
          [3, 2],
          [2, 1],
        ],
      },
    ],
    [
      'Para que cada cuerda suene limpia, pisa con la punta de los dedos, justo detrás del traste, y arquea los dedos para no tapar las cuerdas de al lado.',
      { fig: [4] },
    ],
    [
      'El ejercicio es un arpegio: deja el acorde pisado y toca sus cuerdas una a una. El micrófono revisa que cada nota suene clara.',
      {},
    ],
  ],
  songs: [
    [
      'Horse with No Name',
      'America',
      'Alterna dos acordes muy sencillos.',
      'horse+with+no+name+guitarra+tutorial',
    ],
    [
      'Eleanor Rigby',
      'The Beatles',
      'Gira alrededor de Mi menor.',
      'eleanor+rigby+guitarra+acordes+tutorial',
    ],
  ],
});
add('do-sol', {
  title: 'Do mayor y Sol mayor',
  kind: 'ejercicio',
  dur: '8 min',
  fig: 'chordsB',
  bpm: 60,
  goal: 'Sumar dos acordes mayores y cuidar la cuerda grave de cada uno.',
  yt: 'acordes+do+sol+guitarra+principiantes',
  notes: [
    ...arp(0, 'C', [5, 4, 3, 2]),
    ...arp(4, 'C', [5, 4, 3, 2]),
    ...arp(8, 'G', [6, 5, 4, 1]),
    ...arp(12, 'G', [6, 5, 4, 1]),
  ],
  steps: [
    [
      'Do mayor se arma en escalera: dedo tres en el traste tres de la quinta cuerda, dedo dos en el dos de la cuarta y dedo uno en el uno de la segunda.',
      {
        fig: [1],
        p: [
          [5, 3],
          [4, 2],
          [2, 1],
        ],
      },
    ],
    [
      'En Do la sexta cuerda no suena. Empieza el rasgueo o el arpegio desde la quinta.',
      { fig: [2], s: [5] },
    ],
    [
      'Sol mayor abarca todo el mástil: dedo dos en el traste tres de la sexta, dedo uno en el dos de la quinta y dedo tres en el tres de la primera.',
      {
        fig: [3],
        p: [
          [6, 3],
          [5, 2],
          [1, 3],
        ],
      },
    ],
    [
      'Las cuerdas del medio de Sol van al aire. Si suenan apagadas, es que algún dedo las está rozando.',
      { fig: [4], s: [4, 3, 2] },
    ],
    [
      'Toca el arpegio de cada acorde. Antes de empezar, mira el siguiente acorde y prepara los dedos en el aire.',
      {},
    ],
  ],
  songs: [
    [
      'Knockin’ on Heaven’s Door',
      'Bob Dylan',
      'Sol, Re, Do y La menor en bucle.',
      'knockin+on+heavens+door+guitarra+tutorial',
    ],
    [
      'Wonderwall',
      'Oasis',
      'Usa formas de Sol y Mi menor.',
      'wonderwall+guitarra+tutorial+principiantes',
    ],
  ],
});
add('progresion', {
  title: 'Re mayor y tu primera progresión',
  kind: 'ejercicio',
  dur: '9 min',
  fig: 'chordsC',
  bpm: 60,
  goal: 'Encadenar Sol, Re, Mi menor y Do, la progresión de cientos de canciones.',
  yt: 'progresion+sol+re+mi+menor+do+guitarra',
  notes: [
    ...arp(0, 'D', [4, 3, 2, 1]),
    ...arp(4, 'G', [6, 4, 3, 1]),
    ...arp(8, 'D', [4, 3, 2, 1]),
    ...arp(12, 'Em', [6, 4, 3, 2]),
    ...arp(16, 'C', [5, 4, 3, 2]),
  ],
  steps: [
    [
      'Re mayor es un triángulo pequeño en las tres cuerdas agudas: dedo uno en el traste dos de la tercera, dedo tres en el tres de la segunda y dedo dos en el dos de la primera.',
      {
        fig: [1],
        p: [
          [3, 2],
          [2, 3],
          [1, 2],
        ],
      },
    ],
    ['En Re solo suenan cuatro cuerdas: empieza en la cuarta, al aire.', { fig: [1], s: [4] }],
    [
      'Ahora encadena Sol, Re, Mi menor y Do. Es una progresión uno, cinco, seis, cuatro, y la vas a oír en muchísimas canciones pop y rock.',
      { fig: [2, 1, 3, 4, 5] },
    ],
    [
      'El truco para cambiar rápido es buscar dedos que se quedan o se deslizan. De Mi menor a Do, por ejemplo, el dedo dos pasa de la quinta a la cuarta cuerda sin salir del traste 2.',
      {
        fig: [3, 4],
        p: [
          [5, 2],
          [4, 2],
        ],
      },
    ],
    ['Primero el arpegio de Re y luego la progresión, una nota por pulso.', {}],
  ],
  songs: [
    [
      'Let It Be',
      'The Beatles',
      'Una variante de la misma progresión.',
      'let+it+be+guitarra+acordes+tutorial',
    ],
    [
      'With or Without You',
      'U2',
      'Cuatro acordes que se repiten toda la canción.',
      'with+or+without+you+guitarra+tutorial',
    ],
  ],
});

/* ---------- Ritmo y rasgueo ---------- */
add('pulso', {
  title: 'Rasgueo en negras y corcheas',
  kind: 'ejercicio',
  dur: '6 min',
  fig: 'strum',
  bpm: 70,
  goal: 'Rasguear a tiempo con el brazo como un péndulo.',
  yt: 'rasgueo+guitarra+principiantes+negras+corcheas',
  notes: [
    ...pattern(
      ['Em', 'Em'],
      [
        [0, 'd'],
        [1, 'd'],
        [2, 'd'],
        [3, 'd'],
      ]
    ),
    ...pattern(
      ['Em', 'Em'],
      [
        [0, 'd'],
        [0.5, 'u'],
        [1, 'd'],
        [1.5, 'u'],
        [2, 'd'],
        [2.5, 'u'],
        [3, 'd'],
        [3.5, 'u'],
      ]
    ).map(([b, ...r]) => [b + 8, ...r]),
  ],
  steps: [
    [
      'Rasguear es barrer varias cuerdas con la púa de un solo golpe. La flecha hacia abajo va de la sexta a la primera; la flecha hacia arriba, al revés.',
      { fig: [1, 2] },
    ],
    [
      'Cuenta en voz alta: uno, dos, tres, cuatro. Cada número es una negra y lleva un golpe hacia abajo.',
      { fig: [1] },
    ],
    [
      'Las corcheas dividen cada pulso en dos: uno y, dos y. Abajo en el número, arriba en la y.',
      { fig: [2] },
    ],
    [
      'El brazo no para nunca: baja y sube como un péndulo, aunque a veces no toque las cuerdas. Así nunca pierdes el pulso.',
      { fig: [4] },
    ],
    [
      'Arma Mi menor y rasguea. Aquí el micrófono no escucha notas sino golpes: cuenta cada rasgueo y mira si cae a tiempo.',
      { s: [6, 5, 4, 3, 2, 1] },
    ],
  ],
  songs: [
    [
      'Bad Moon Rising',
      'Creedence Clearwater Revival',
      'Rasgueo constante y alegre.',
      'bad+moon+rising+guitarra+tutorial',
    ],
  ],
});
add('patron', {
  title: 'El patrón de rasgueo más usado',
  kind: 'ejercicio',
  dur: '8 min',
  fig: 'strum',
  bpm: 65,
  goal: 'Tocar el patrón abajo, abajo-arriba, arriba-abajo-arriba sin perder el pulso.',
  yt: 'patron+rasgueo+abajo+abajo+arriba+arriba+abajo+arriba',
  notes: pattern(
    ['Am', 'Am', 'C', 'C'],
    [
      [0, 'd'],
      [1, 'd'],
      [1.5, 'u'],
      [2.5, 'u'],
      [3, 'd'],
      [3.5, 'u'],
    ]
  ),
  steps: [
    [
      'Este patrón se usa en muchísimas canciones: abajo, abajo arriba, arriba abajo arriba.',
      { fig: [3] },
    ],
    [
      'Cuéntalo así: uno, dos y, y, cuatro y. En el tres el brazo baja sin tocar las cuerdas: es un golpe fantasma.',
      { fig: [3, 4] },
    ],
    [
      'Los golpes hacia arriba son más suaves y suelen tocar solo las cuerdas agudas. No hace falta llegar a la sexta.',
      { fig: [2] },
    ],
    ['Dos compases en La menor y dos en Do. Empieza lento: el tempo se sube después.', {}],
  ],
  songs: [
    [
      'Riptide',
      'Vance Joy',
      'Rasgueo de corcheas con acentos.',
      'riptide+guitarra+tutorial+rasgueo',
    ],
    [
      'Zombie',
      'The Cranberries',
      'Patrón muy parecido sobre cuatro acordes.',
      'zombie+cranberries+guitarra+tutorial',
    ],
  ],
});
add('cambios-ritmo', {
  title: 'Cambiar de acorde sin perder el ritmo',
  kind: 'ejercicio',
  dur: '8 min',
  fig: 'chordsC',
  bpm: 60,
  goal: 'Rasguear la progresión Sol, Re, Mi menor, Do sin parar entre acordes.',
  yt: 'cambiar+acordes+rapido+guitarra+ritmo',
  notes: pattern(
    ['G', 'D', 'Em', 'C'],
    [
      [0, 'd'],
      [1, 'd'],
      [2, 'd'],
      [2.5, 'u'],
      [3, 'd'],
      [3.5, 'u'],
    ]
  ),
  steps: [
    [
      'El error más común es parar el brazo mientras la otra mano busca el acorde. El ritmo manda: el brazo sigue aunque el acorde llegue tarde.',
      {},
    ],
    [
      'Usa el último golpe de cada compás, el de arriba en el cuatro y, para soltar el acorde y viajar al siguiente. Si suenan cuerdas al aire ahí, no pasa nada.',
      { fig: [5] },
    ],
    [
      'Mira el siguiente acorde antes de tiempo y mueve primero el dedo que más lejos tiene que ir.',
      { fig: [1, 2, 3, 4, 5] },
    ],
    ['Un compás por acorde: abajo, abajo, abajo arriba, abajo arriba.', {}],
  ],
  songs: [
    [
      'Stand by Me',
      'Ben E. King',
      'Sol, Mi menor, Do y Re con un ritmo constante.',
      'stand+by+me+guitarra+tutorial',
    ],
  ],
});

/* ---------- Acordes de rock ---------- */
const pc = (b, s, f, lab) => [b, s, f, { shape: [[s - 1, f + 2]], lab, oct: true }];
add('power', {
  title: 'Power chords',
  kind: 'ejercicio',
  dur: '7 min',
  fig: 'power',
  bpm: 70,
  goal: 'Armar la forma de power chord y moverla por el mástil.',
  yt: 'power+chords+guitarra+tutorial',
  notes: [
    pc(0, 6, 0, 'E5'),
    pc(1, 6, 0, 'E5'),
    pc(2, 6, 3, 'G5'),
    pc(3, 6, 3, 'G5'),
    pc(4, 6, 5, 'A5'),
    pc(5, 6, 5, 'A5'),
    pc(6, 6, 3, 'G5'),
    pc(7, 6, 0, 'E5'),
  ],
  steps: [
    [
      'Un power chord tiene solo dos notas: la fundamental y su quinta. Con distorsión suena enorme y es la base del rock.',
      {
        fig: [1, 2],
        p: [
          [6, 3],
          [5, 5],
        ],
      },
    ],
    ['Pon el índice en la fundamental, en la sexta cuerda.', { fig: [1], p: [[6, 3]] }],
    [
      'El anular va dos trastes más arriba, en la cuerda de al lado. Esa es la quinta.',
      { fig: [2], p: [[5, 5]] },
    ],
    [
      'La forma es móvil: si la deslizas por el mástil cambias de acorde sin cambiar la posición de los dedos.',
      { fig: [3] },
    ],
    ['Toca solo esas dos cuerdas. El micrófono reconoce la nota grave del acorde.', {}],
  ],
  songs: [
    [
      'You Really Got Me',
      'The Kinks',
      'Riff clásico hecho con power chords.',
      'you+really+got+me+guitarra+tutorial',
    ],
    [
      'Smells Like Teen Spirit',
      'Nirvana',
      'Su riff principal usa power chords.',
      'smells+like+teen+spirit+guitarra+tutorial',
    ],
  ],
});
add('palm', {
  title: 'Palm muting',
  kind: 'ejercicio',
  dur: '6 min',
  bpm: 90,
  goal: 'Apagar las cuerdas con la mano derecha para un sonido corto y con golpe.',
  yt: 'palm+mute+guitarra+tutorial',
  notes: [
    [0, 6, 0],
    [1, 6, 0],
    [2, 6, 0],
    [3, 6, 0],
    [4, 6, 0],
    [5, 6, 0],
    [6, 6, 3],
    [7, 6, 5],
  ],
  steps: [
    [
      'El palm muting apaga un poco las cuerdas con el canto de la mano derecha, apoyado justo sobre el puente.',
      {},
    ],
    [
      'Si apoyas lejos del puente, la nota se ahoga; si apoyas demasiado cerca, no se apaga. Busca el punto en que suena corta y con golpe.',
      {},
    ],
    ['Activa el sonido Crunch y toca la sexta cuerda al aire con la púa hacia abajo.', { s: [6] }],
    [
      'Levanta la mano en las dos últimas notas para que suenen abiertas. Ese contraste es típico del rock y el metal.',
      {
        p: [
          [6, 3],
          [6, 5],
        ],
      },
    ],
  ],
  songs: [
    [
      'Enter Sandman',
      'Metallica',
      'Riff con mucho palm muting.',
      'enter+sandman+guitarra+tutorial+riff',
    ],
    [
      'Paranoid',
      'Black Sabbath',
      'Riff rápido sobre la sexta cuerda.',
      'paranoid+black+sabbath+guitarra+tutorial',
    ],
  ],
});
add('cambios', {
  title: 'Cambios de acorde a tiempo',
  kind: 'ejercicio',
  dur: '7 min',
  bpm: 80,
  goal: 'Cambiar de power chord sin perder el pulso.',
  yt: 'cambios+de+acordes+guitarra+ejercicio',
  notes: [
    pc(0, 6, 0, 'E5'),
    pc(2, 6, 3, 'G5'),
    pc(4, 6, 5, 'A5'),
    pc(6, 5, 3, 'C5'),
    pc(8, 6, 0, 'E5'),
    pc(10, 6, 3, 'G5'),
    pc(12, 5, 5, 'D5'),
    pc(14, 6, 5, 'A5'),
  ],
  steps: [
    [
      'Ahora encadena power chords al ritmo del metrónomo. Prueba primero en «A mi ritmo» y luego «Con tempo».',
      {},
    ],
    [
      'Mantén la forma de la mano fija y mueve el brazo entero, no los dedos por separado.',
      {
        p: [
          [6, 3],
          [5, 5],
        ],
      },
    ],
    ['Afloja la presión durante el cambio y presiona al llegar. Así no arrastras ruido.', {}],
    ['Mira el siguiente acorde antes de que llegue: la vista siempre va un paso por delante.', {}],
  ],
});

/* ---------- Técnica ---------- */
add('ligados', {
  title: 'Hammer-on y pull-off',
  kind: 'ejercicio',
  dur: '6 min',
  bpm: 70,
  goal: 'Hacer sonar notas solo con la mano izquierda.',
  yt: 'hammer+on+pull+off+guitarra+tutorial',
  notes: [
    [0, 3, 5],
    [1, 3, 7],
    [2, 3, 7],
    [3, 3, 5],
    [4, 2, 5],
    [5, 2, 8],
    [6, 2, 8],
    [7, 2, 5],
  ],
  steps: [
    [
      'Con un hammer-on tocas una nota y, sin usar la púa, golpeas con otro dedo un traste más arriba.',
      {
        p: [
          [3, 5],
          [3, 7],
        ],
      },
    ],
    [
      'El pull-off es lo contrario: con dos dedos puestos, retiras el de arriba tirando un poco de la cuerda hacia abajo.',
      {
        p: [
          [3, 7],
          [3, 5],
        ],
      },
    ],
    ['Solo la primera nota lleva púa. La segunda tiene que sonar casi igual de fuerte.', {}],
    [
      'Practica en la tercera cuerda, del traste cinco al siete, y luego en la segunda, del cinco al ocho.',
      {
        p: [
          [2, 5],
          [2, 8],
        ],
      },
    ],
  ],
});
add('slides', {
  title: 'Slides',
  kind: 'ejercicio',
  dur: '5 min',
  bpm: 70,
  goal: 'Deslizar entre notas sin cortar el sonido.',
  yt: 'slide+guitarra+tecnica+tutorial',
  notes: [
    [0, 4, 7],
    [1, 4, 9],
    [2, 3, 7],
    [3, 3, 9],
    [4, 3, 9],
    [5, 3, 7],
  ],
  steps: [
    [
      'En un slide tocas una nota y deslizas el mismo dedo hasta otro traste sin soltar la presión.',
      {
        p: [
          [4, 7],
          [4, 9],
        ],
      },
    ],
    ['Mantén la presión durante todo el recorrido: si aflojas, la nota se corta.', {}],
    [
      'La nota de llegada suena sin volver a usar la púa. Apunta al traste exacto y no te pases.',
      {},
    ],
    [
      'Desliza del siete al nueve en la cuarta cuerda, y luego sube y baja en la tercera.',
      {
        p: [
          [3, 7],
          [3, 9],
        ],
      },
    ],
  ],
});
add('bends', {
  title: 'Bends y vibrato',
  kind: 'ejercicio',
  dur: '7 min',
  bpm: 60,
  goal: 'Subir la nota un tono exacto empujando la cuerda.',
  yt: 'como+hacer+bends+guitarra+afinados',
  notes: [
    [0, 3, 9],
    [2, 3, 7, { bend: 2 }],
    [4, 2, 10],
    [6, 2, 8, { bend: 2 }],
  ],
  steps: [
    ['Un bend sube la afinación de una nota empujando la cuerda hacia arriba con el dedo.', {}],
    [
      'Primero toca el traste nueve de la tercera cuerda: esa es la nota a la que quieres llegar.',
      { p: [[3, 9]] },
    ],
    [
      'Ahora pisa el traste siete con el anular, apóyalo con el medio y el índice, y empuja hasta que suene igual que el nueve.',
      { p: [[3, 7]] },
    ],
    ['Gira la muñeca como si abrieras una perilla; no empujes solo con el dedo.', {}],
    [
      'El vibrato es lo mismo en pequeño: subir y bajar la cuerda un poco, de forma pareja, para que la nota cante.',
      {},
    ],
  ],
  songs: [
    [
      'Comfortably Numb (solo)',
      'Pink Floyd',
      'Un solo lleno de bends expresivos.',
      'comfortably+numb+solo+bends+tutorial',
    ],
  ],
});

/* ---------- Teoría aplicada ---------- */
const nn = (b, f, lab) => [b, 6, f, { lab }];
add('notas', {
  title: 'Las notas del mástil',
  kind: 'ejercicio',
  dur: '6 min',
  bpm: 60,
  goal: 'Saber qué nota hay en cada traste de la sexta cuerda.',
  yt: 'notas+en+el+mastil+de+la+guitarra',
  notes: [
    nn(0, 0, 'Mi'),
    nn(1, 1, 'Fa'),
    nn(2, 3, 'Sol'),
    nn(3, 5, 'La'),
    nn(4, 7, 'Si'),
    nn(5, 8, 'Do'),
    nn(6, 10, 'Re'),
    nn(7, 12, 'Mi'),
  ],
  steps: [
    [
      'Las notas naturales son siete: Do, Re, Mi, Fa, Sol, La y Si. Entre casi todas hay dos trastes de distancia: un tono.',
      {},
    ],
    [
      'Solo entre Mi y Fa, y entre Si y Do, hay medio tono: un solo traste.',
      {
        p: [
          [6, 0],
          [6, 1],
          [6, 7],
          [6, 8],
        ],
      },
    ],
    [
      'En el traste doce la nota se repite una octava más aguda. Por eso ese traste tiene dos marcas.',
      {
        p: [
          [6, 0],
          [6, 12],
        ],
      },
    ],
    [
      'Aprende las notas de la sexta cuerda: te sirven para ubicar acordes y escalas en todo el mástil.',
      {
        p: [
          [6, 0],
          [6, 1],
          [6, 3],
          [6, 5],
          [6, 7],
          [6, 8],
          [6, 10],
          [6, 12],
        ],
      },
    ],
    ['Toca cada nota diciendo su nombre en voz alta.', {}],
  ],
});
add('penta', {
  title: 'Pentatónica de La menor, posición 1',
  kind: 'ejercicio',
  jam: true,
  dur: '7 min',
  bpm: 80,
  goal: 'Dominar la escala más usada en solos de rock y blues.',
  yt: 'pentatonica+la+menor+posicion+1+guitarra',
  notes: [
    [0, 6, 5],
    [1, 6, 8],
    [2, 5, 5],
    [3, 5, 7],
    [4, 4, 5],
    [5, 4, 7],
    [6, 3, 5],
    [7, 3, 7],
    [8, 2, 5],
    [9, 2, 8],
    [10, 1, 5],
    [11, 1, 8],
    [12, 1, 5],
    [13, 2, 8],
    [14, 2, 5],
    [15, 3, 7],
    [16, 3, 5],
    [17, 4, 7],
    [18, 4, 5],
    [19, 5, 7],
    [20, 5, 5],
    [21, 6, 8],
    [22, 6, 5],
  ],
  steps: [
    [
      'Subimos hasta el traste cinco. Aquí vive la pentatónica de La menor, la escala de miles de solos.',
      {
        p: [
          [6, 5],
          [6, 8],
          [5, 5],
          [5, 7],
          [4, 5],
          [4, 7],
          [3, 5],
          [3, 7],
          [2, 5],
          [2, 8],
          [1, 5],
          [1, 8],
        ],
      },
    ],
    [
      'Son dos notas por cuerda. El índice se queda en el traste cinco en todas las cuerdas.',
      {
        p: [
          [6, 5],
          [5, 5],
          [4, 5],
          [3, 5],
          [2, 5],
          [1, 5],
        ],
      },
    ],
    [
      'En la sexta, la segunda y la primera, el meñique va al traste ocho.',
      {
        p: [
          [6, 8],
          [2, 8],
          [1, 8],
        ],
      },
    ],
    [
      'En la quinta, la cuarta y la tercera, el anular va al traste siete.',
      {
        p: [
          [5, 7],
          [4, 7],
          [3, 7],
        ],
      },
    ],
    [
      'Estas tres notas son La, la base de la escala. Al improvisar, terminar en ellas suena a casa.',
      {
        p: [
          [6, 5],
          [4, 7],
          [1, 5],
        ],
      },
    ],
  ],
  songs: [
    [
      'Stairway to Heaven (solo)',
      'Led Zeppelin',
      'Gran parte del solo está en esta caja de La menor.',
      'stairway+to+heaven+solo+pentatonica+tutorial',
    ],
    [
      'Whole Lotta Love',
      'Led Zeppelin',
      'Riff hecho con la pentatónica menor, en Mi.',
      'whole+lotta+love+riff+guitarra+tutorial',
    ],
  ],
});
add('mayor', {
  title: 'La escala mayor',
  kind: 'ejercicio',
  dur: '6 min',
  bpm: 70,
  goal: 'Tocar Sol mayor y entender su fórmula de tonos y semitonos.',
  yt: 'escala+mayor+guitarra+explicacion',
  notes: [
    [0, 6, 3],
    [1, 6, 5],
    [2, 5, 2],
    [3, 5, 3],
    [4, 5, 5],
    [5, 4, 2],
    [6, 4, 4],
    [7, 4, 5],
  ],
  steps: [
    ['La escala mayor es la base de la armonía: el do, re, mi que todos conocemos.', {}],
    ['Su fórmula es: tono, tono, semitono, tono, tono, tono, semitono.', {}],
    [
      'Esta es Sol mayor, empezando en el traste tres de la sexta cuerda.',
      {
        p: [
          [6, 3],
          [6, 5],
          [5, 2],
          [5, 3],
          [5, 5],
          [4, 2],
          [4, 4],
          [4, 5],
        ],
      },
    ],
    [
      'Fíjate en los semitonos: de Si a Do y de Fa sostenido a Sol hay un solo traste.',
      {
        p: [
          [5, 2],
          [5, 3],
          [4, 4],
          [4, 5],
        ],
      },
    ],
    ['Tócala subiendo, una nota por pulso, y escucha cómo el último Sol suena a llegada.', {}],
  ],
});

/* ---------- Improvisación y solos ---------- */
const r = (b, s, f, lab) => [b, s, f, { lab, oct: true }];
add('blues', {
  title: 'Blues de 12 compases',
  kind: 'ejercicio',
  jam: true,
  dur: '8 min',
  fig: 'blues',
  bpm: 90,
  goal: 'Entender y tocar la progresión más usada del blues y el rock.',
  yt: 'blues+12+compases+guitarra+explicacion',
  notes: [
    r(0, 6, 5, 'A'),
    r(2, 6, 5, 'A'),
    r(4, 6, 5, 'A'),
    r(6, 6, 5, 'A'),
    r(8, 5, 5, 'D'),
    r(10, 5, 5, 'D'),
    r(12, 6, 5, 'A'),
    r(14, 6, 5, 'A'),
    r(16, 5, 7, 'E'),
    r(18, 5, 5, 'D'),
    r(20, 6, 5, 'A'),
    r(22, 5, 7, 'E'),
  ],
  steps: [
    [
      'El blues de doce compases es la progresión más tocada del blues y del rock. Usa solo tres acordes.',
      { fig: [1, 2, 3] },
    ],
    [
      'En La, esos acordes son La, Re y Mi: los grados uno, cuatro y cinco.',
      {
        p: [
          [6, 5],
          [5, 5],
          [5, 7],
        ],
      },
    ],
    [
      'Los cuatro primeros compases son de La. Luego vienen dos de Re y dos de La.',
      { fig: [1, 2] },
    ],
    [
      'Al final: Mi, Re, La y Mi. Ese último Mi se llama turnaround y te devuelve al comienzo.',
      { fig: [3, 4] },
    ],
    [
      'Toca la nota grave de cada acorde siguiendo la progresión. Pronto la reconocerás en cientos de canciones.',
      {},
    ],
  ],
  songs: [
    [
      'Pride and Joy',
      'Stevie Ray Vaughan',
      'Shuffle de blues de 12 compases en Mi.',
      'pride+and+joy+guitarra+tutorial',
    ],
    [
      'Sweet Home Chicago',
      'Robert Johnson',
      'Un estándar del blues de 12 compases.',
      'sweet+home+chicago+guitarra+tutorial',
    ],
  ],
});
add('licks', {
  title: 'Tus primeros licks de solo',
  kind: 'ejercicio',
  jam: true,
  dur: '7 min',
  bpm: 70,
  goal: 'Tocar una frase de solo completa con bend y vibrato.',
  yt: 'licks+pentatonica+la+menor+principiantes',
  notes: [
    [0, 1, 8],
    [1, 1, 5],
    [2, 2, 8],
    [3, 2, 5],
    [4, 3, 7, { bend: 2 }],
    [6, 3, 5],
    [7, 4, 7],
  ],
  steps: [
    ['Un lick es una frase corta que puedes reutilizar en tus solos.', {}],
    [
      'Este usa la pentatónica de La menor y baja por la primera y la segunda cuerda.',
      {
        p: [
          [1, 8],
          [1, 5],
          [2, 8],
          [2, 5],
        ],
      },
    ],
    [
      'En el traste siete de la tercera cuerda haz un bend de un tono: tiene que sonar como el traste nueve.',
      { p: [[3, 7]] },
    ],
    [
      'Termina en el traste siete de la cuarta cuerda, que es un La. Añade vibrato a esa última nota.',
      { p: [[4, 7]] },
    ],
  ],
  songs: [
    [
      'Stairway to Heaven (solo)',
      'Led Zeppelin',
      'Frases en la misma caja de La menor.',
      'stairway+to+heaven+solo+tutorial',
    ],
  ],
});
add('frases', {
  title: 'Pregunta y respuesta',
  kind: 'ejercicio',
  jam: true,
  dur: '7 min',
  bpm: 70,
  goal: 'Construir frases que suenen musicales al improvisar.',
  yt: 'improvisar+guitarra+pregunta+respuesta',
  notes: [
    [0, 2, 5],
    [1, 2, 8],
    [2, 1, 8],
    [4, 1, 8],
    [5, 1, 5],
    [6, 2, 8],
    [7, 2, 5],
    [8, 3, 7],
    [9, 4, 7],
  ],
  steps: [
    ['Improvisar es conversar: una frase pregunta y la siguiente responde.', {}],
    [
      'La pregunta termina en una nota que deja tensión, como el Do del traste ocho de la primera cuerda.',
      { p: [[1, 8]] },
    ],
    ['La respuesta vuelve a casa: termina en La, la nota base de la escala.', { p: [[4, 7]] }],
    ['Deja silencios entre frases. Los silencios hacen que el solo respire.', {}],
    ['Toca esta pregunta y respuesta, y luego inventa las tuyas con las mismas notas.', {}],
  ],
});

/* ---------- Avanzado ---------- */
add('jam', {
  title: 'Improvisa sobre una base',
  kind: 'teoria',
  dur: '10 min',
  fig: 'blues',
  jam: true,
  goal: 'Tocar libremente con la pentatónica de La menor sobre un blues que suena de fondo.',
  yt: 'improvisar+blues+la+pentatonica+backing+track',
  steps: [
    [
      'Ahora el ejercicio es tuyo. Pulsa «Base para improvisar» y sonará un blues de doce compases en La con batería, bajo y acordes.',
      { fig: [1, 2, 3, 4] },
    ],
    [
      'Toca solo notas de la pentatónica de La menor en el quinto traste. Todas funcionan sobre los tres acordes.',
      {
        p: [
          [6, 5],
          [6, 8],
          [5, 5],
          [5, 7],
          [4, 5],
          [4, 7],
          [3, 5],
          [3, 7],
          [2, 5],
          [2, 8],
          [1, 5],
          [1, 8],
        ],
      },
    ],
    [
      'El micrófono marca en verde cada nota que esté en la escala. Al final verás qué porcentaje de tus notas encajó.',
      {},
    ],
    [
      'Usa lo que ya sabes: licks, bends y pregunta y respuesta. Deja silencios; respirar también es música.',
      {},
    ],
    ['Usa auriculares si puedes: así el micrófono te oye a ti y no a la base.', {}],
  ],
  songs: [],
});
add('legato', {
  title: 'Legato de tres notas por cuerda',
  kind: 'ejercicio',
  dur: '7 min',
  bpm: 70,
  goal: 'Encadenar pull-offs con volumen parejo.',
  yt: 'legato+guitarra+ejercicio+tres+notas+por+cuerda',
  notes: [
    [0, 1, 8],
    [1, 1, 7],
    [2, 1, 5],
    [3, 2, 8],
    [4, 2, 6],
    [5, 2, 5],
    [6, 3, 7],
    [7, 3, 5],
    [8, 3, 4],
  ],
  steps: [
    [
      'Legato significa ligado: muchas notas con pocos golpes de púa, usando hammer-ons y pull-offs.',
      {},
    ],
    [
      'Aquí tocas tres notas por cuerda: la primera con púa y las otras dos con pull-offs.',
      {
        p: [
          [1, 8],
          [1, 7],
          [1, 5],
        ],
      },
    ],
    ['Usa meñique, anular e índice, y mantén los dedos cerca del diapasón.', {}],
    ['Busca que las tres notas suenen con el mismo volumen. Empieza muy lento.', {}],
  ],
});
add('tapping', {
  title: 'Tapping básico',
  kind: 'ejercicio',
  dur: '7 min',
  bpm: 70,
  goal: 'Usar la mano derecha sobre el diapasón para frases rápidas.',
  yt: 'tapping+guitarra+tutorial+principiantes',
  notes: [
    [0, 1, 12],
    [1, 1, 5],
    [2, 1, 8],
    [3, 1, 12],
    [4, 1, 5],
    [5, 1, 8],
    [6, 1, 12],
    [7, 1, 5],
    [8, 1, 8],
  ],
  steps: [
    [
      'En el tapping la mano derecha también pisa el diapasón: golpeas un traste con un dedo y lo retiras como un pull-off.',
      {},
    ],
    [
      'Golpea el traste doce de la primera cuerda con el dedo medio de la mano derecha.',
      { p: [[1, 12]] },
    ],
    [
      'Al retirarlo, tira un poco de la cuerda para que suene el traste cinco, que ya pisas con el índice izquierdo.',
      { p: [[1, 5]] },
    ],
    [
      'Luego haz un hammer-on al traste ocho con el meñique. Repite: doce, cinco, ocho.',
      {
        p: [
          [1, 12],
          [1, 5],
          [1, 8],
        ],
      },
    ],
    ['Apoya la palma derecha sobre las otras cuerdas para que no suenen solas.', {}],
  ],
  songs: [
    [
      'Eruption',
      'Van Halen',
      'El solo que hizo famoso el tapping.',
      'eruption+van+halen+tapping+tutorial',
    ],
  ],
});

add('sweep', {
  title: 'Sweep picking',
  kind: 'ejercicio',
  dur: '9 min',
  bpm: 50,
  goal: 'Barrer un arpegio de La menor con un solo movimiento de púa por dirección.',
  yt: 'sweep+picking+tutorial+principiantes+la+menor',
  notes: [
    [0, 3, 14],
    [0.5, 2, 13],
    [1, 1, 12],
    [1.5, 2, 13],
    [2, 3, 14],
    [2.5, 2, 13],
    [3, 1, 12],
    [3.5, 2, 13],
    [4, 5, 12],
    [4.5, 4, 14],
    [5, 3, 14],
    [5.5, 2, 13],
    [6, 1, 12],
    [6.5, 1, 17, { lab: '17h' }],
    [7, 1, 12, { lab: '12p' }],
    [7.5, 2, 13],
    [8, 3, 14],
    [8.5, 4, 14],
    [9, 5, 12],
  ],
  steps: [
    [
      'En el sweep la púa no alterna: atraviesa varias cuerdas seguidas en la misma dirección, como un rasgueo a cámara lenta.',
      {},
    ],
    [
      'Empieza con tres cuerdas. Estas notas forman La menor: La, Do y Mi.',
      {
        p: [
          [3, 14],
          [2, 13],
          [1, 12],
        ],
      },
    ],
    [
      'Baja la púa por la tercera, la segunda y la primera en un solo movimiento, y vuelve subiendo igual.',
      { s: [3, 2, 1] },
    ],
    [
      'La clave es apagar cada nota al pasar a la siguiente: levanta un poco el dedo anterior. Si suenan juntas, es un acorde, no un arpegio.',
      {
        p: [
          [3, 14],
          [2, 13],
        ],
      },
    ],
    [
      'Luego amplía a cinco cuerdas desde el traste doce de la quinta. Arriba haces un ligado al diecisiete y vuelves.',
      {
        p: [
          [5, 12],
          [4, 14],
          [1, 17],
        ],
      },
    ],
    [
      'Hazlo muy lento y en «A mi ritmo»: cada nota tiene que sonar sola. La velocidad llega con semanas de práctica.',
      {},
    ],
  ],
  songs: [
    [
      'Far Beyond the Sun',
      'Yngwie Malmsteen',
      'Arpegios barridos a gran velocidad.',
      'far+beyond+the+sun+sweep+tutorial',
    ],
  ],
});

/* ---------- Acordes con cejilla ---------- */
Object.assign(CHORDS, {
  E: {
    pos: [
      [6, 0],
      [5, 2],
      [4, 2],
      [3, 1],
      [2, 0],
      [1, 0],
    ],
    fing: { 5: 2, 4: 3, 3: 1 },
  },
  Fs: {
    label: 'F',
    pos: [
      [4, 3],
      [3, 2],
      [2, 1],
      [1, 1],
    ],
    fing: { 4: 3, 3: 2, 2: 1, 1: 1 },
  },
});
Object.assign(NAME, { E: 'Mi mayor', Fs: 'Fa fácil' });

add('fa', {
  title: 'Fa mayor con cejilla',
  kind: 'ejercicio',
  dur: '10 min',
  fig: 'chordsF',
  bpm: 55,
  goal: 'Hacer sonar las seis cuerdas de Fa con el índice como cejilla.',
  yt: 'como+tocar+fa+mayor+cejilla+guitarra',
  notes: [
    ...arp(0, 'F', [6, 4, 3, 2]),
    ...arp(4, 'F', [6, 4, 3, 2]),
    ...arp(8, 'F', [6, 5, 4, 3, 2, 1]),
  ],
  steps: [
    [
      'Una cejilla es el dedo índice pisando varias cuerdas a la vez, como si fuera una cejuela móvil. Con ella puedes tocar acordes en cualquier traste.',
      {},
    ],
    [
      'Fa es la forma de Mi mayor corrida un traste. Los dedos 2, 3 y 4 hacen la forma de Mi, y el índice ocupa el lugar de la cejuela.',
      { fig: [2, 1] },
    ],
    [
      'Pon el índice recto sobre las seis cuerdas del traste 1, cerca del traste, apoyando el lado más duro del dedo, el que mira hacia la cabeza de la guitarra.',
      {
        fig: [4],
        p: [
          [6, 1],
          [2, 1],
          [1, 1],
        ],
      },
    ],
    [
      'Luego el dedo 3 en el traste 3 de la quinta, el 4 en el 3 de la cuarta y el 2 en el 2 de la tercera.',
      {
        fig: [1],
        p: [
          [5, 3],
          [4, 3],
          [3, 2],
        ],
      },
    ],
    [
      'Si alguna cuerda suena apagada, gira un poco el índice o súbelo hacia el traste. El pulgar va detrás del mástil, a la altura del dedo 2: no aprietes con todo el brazo.',
      { fig: [4] },
    ],
    [
      'Si aún cuesta, empieza por el Fa fácil de cuatro cuerdas y añade las graves con los días.',
      {
        fig: [3],
        p: [
          [4, 3],
          [3, 2],
          [2, 1],
          [1, 1],
        ],
      },
    ],
    ['Toca el arpegio despacio: cada cuerda tiene que sonar limpia antes de seguir.', {}],
  ],
  songs: [
    ['Let It Be', 'The Beatles', 'Do, Sol, La menor y Fa.', 'let+it+be+guitarra+acordes+tutorial'],
  ],
});
add('sim', {
  title: 'Si menor con cejilla',
  kind: 'ejercicio',
  dur: '9 min',
  fig: 'chordsBm',
  bpm: 55,
  goal: 'Tocar Si menor con la forma de La menor y la cejilla en el traste 2.',
  yt: 'como+tocar+si+menor+cejilla+guitarra',
  notes: [
    ...arp(0, 'Bm', [5, 4, 3, 2]),
    ...arp(4, 'Bm', [5, 4, 3, 2]),
    ...arp(8, 'Bm', [5, 4, 3, 2, 1]),
  ],
  steps: [
    [
      'Si menor usa la forma de La menor, movida dos trastes, con el índice como cejilla en el traste 2.',
      { fig: [1, 2] },
    ],
    [
      'El índice pisa de la quinta a la primera cuerda en el traste 2. La sexta no suena: por eso lleva una equis.',
      {
        fig: [3],
        p: [
          [5, 2],
          [1, 2],
        ],
      },
    ],
    [
      'Encima van el dedo 3 en el traste 4 de la cuarta, el 4 en el 4 de la tercera y el 2 en el 3 de la segunda.',
      {
        fig: [2],
        p: [
          [4, 4],
          [3, 4],
          [2, 3],
        ],
      },
    ],
    [
      'La nota más grave, en la quinta cuerda, es la tónica: Si. Si mueves la forma, esa nota te dice qué acorde estás tocando.',
      { p: [[5, 2]] },
    ],
    ['Toca el arpegio desde la quinta cuerda, sin rozar la sexta.', {}],
  ],
  songs: [
    [
      'Hotel California',
      'Eagles',
      'Empieza en Si menor con cejilla.',
      'hotel+california+guitarra+acordes+tutorial',
    ],
  ],
});
add('moviles', {
  title: 'Acordes móviles',
  kind: 'ejercicio',
  dur: '10 min',
  fig: 'chordsMov',
  bpm: 55,
  goal: 'Mover las formas con cejilla para tocar Fa, Sol, La menor y Do.',
  yt: 'acordes+con+cejilla+moviles+forma+mi+forma+la',
  notes: [
    ...arp(0, 'F', [6, 4, 3, 2]),
    ...arp(4, 'G3', [6, 4, 3, 2]),
    ...arp(8, 'Am5', [6, 4, 3, 2]),
    ...arp(12, 'C3', [5, 4, 3, 2]),
  ],
  steps: [
    [
      'Lo mejor de la cejilla es que la forma no cambia: la mueves y cambia el acorde. Con dos formas ya tocas casi cualquier acorde mayor o menor.',
      {},
    ],
    [
      'Forma de Mi: la tónica está en la sexta cuerda. En el traste 1 es Fa; en el traste 3, Sol.',
      {
        fig: [1, 2],
        p: [
          [6, 1],
          [6, 3],
        ],
      },
    ],
    [
      'Forma de Mi menor: igual, pero sin el dedo 2. En el traste 5 la tónica es La, así que suena La menor.',
      { fig: [3], p: [[6, 5]] },
    ],
    [
      'Forma de La: la tónica está en la quinta cuerda. En el traste 3 es Do. El dedo 3 puede pisar las tres cuerdas del medio a la vez.',
      { fig: [4], p: [[5, 3]] },
    ],
    [
      'Para saber dónde poner cada acorde, usa las notas de la sexta y la quinta cuerda que viste en «Las notas del mástil».',
      {},
    ],
    [
      'Encadena Fa, Sol, La menor y Do en arpegio. Prepara la forma en el aire antes de cada cambio.',
      {},
    ],
  ],
  songs: [
    [
      'Creep',
      'Radiohead',
      'Sol, Si, Do y Do menor, casi todo con cejilla.',
      'creep+radiohead+guitarra+tutorial',
    ],
  ],
});

/* ---------- Rock: galope con palm mute ---------- */
add('galope', {
  title: 'El galope con palm mute',
  kind: 'ejercicio',
  dur: '7 min',
  bpm: 70,
  goal: 'Tocar el ritmo de galope (una corchea y dos semicorcheas) apagado con la palma.',
  yt: 'galope+guitarra+palm+mute+metal+ritmo',
  notes: [0, 1, 2, 3, 4, 5, 6, 7].flatMap((b) => [
    [b, 6, 0, { lab: 'PM' }],
    [b + 0.5, 6, 0, { lab: 'PM' }],
    [b + 0.75, 6, 0, { lab: 'PM' }],
  ]),
  steps: [
    [
      'El galope repite tres golpes por pulso: uno largo y dos cortos. Suena como un caballo: ta, taca, ta, taca.',
      {},
    ],
    [
      'Cuéntalo: «uno, y-a». El primer golpe cae en el número; los otros dos, en la segunda mitad del pulso.',
      {},
    ],
    [
      'Apoya el borde de la palma sobre las cuerdas, justo encima del puente, para que suenen secas. Es el palm mute que ya conoces.',
      { s: [6] },
    ],
    ['La púa va abajo, abajo, arriba. Así la mano no se cansa cuando el tempo sube.', { s: [6] }],
    [
      'Toca la sexta cuerda al aire. Empieza lento: la precisión importa más que la velocidad.',
      { p: [[6, 0]] },
    ],
  ],
  songs: [
    [
      'Run to the Hills',
      'Iron Maiden',
      'El galope más famoso del metal.',
      'run+to+the+hills+guitarra+tutorial',
    ],
  ],
});

/* ---------- Ritmo: semicorcheas ---------- */
add('semicorcheas', {
  title: 'Rasgueo en semicorcheas',
  kind: 'ejercicio',
  dur: '8 min',
  fig: 'strum16',
  bpm: 55,
  goal: 'Dividir el pulso en cuatro golpes y mezclarlos con corcheas.',
  yt: 'rasgueo+semicorcheas+guitarra+principiantes',
  notes: [
    ...pattern(
      ['Em'],
      [0, 1, 2, 3].flatMap((b) => [
        [b, 'd'],
        [b + 0.25, 'u'],
        [b + 0.5, 'd'],
        [b + 0.75, 'u'],
      ])
    ),
    ...pattern(
      ['Em', 'Am'],
      [
        [0, 'd'],
        [1, 'd'],
        [1.25, 'u'],
        [1.5, 'd'],
        [1.75, 'u'],
        [2, 'd'],
        [3, 'd'],
        [3.25, 'u'],
        [3.5, 'd'],
        [3.75, 'u'],
      ]
    ).slice(10), // solo el segundo compás, en La menor
  ],
  steps: [
    [
      'Las semicorcheas dividen cada pulso en cuatro: «uno-e-y-a». El brazo se mueve el doble de rápido que en corcheas.',
      { fig: [1] },
    ],
    [
      'La regla no cambia: abajo en el número y en la «y», arriba en las otras dos. El brazo nunca para.',
      { fig: [1, 2] },
    ],
    [
      'Primero un compás de semicorcheas seguidas en Mi menor. Luego un compás en La menor que alterna negras y grupos de cuatro.',
      { fig: [3] },
    ],
    [
      'Los golpes hacia arriba solo rozan las cuerdas agudas. Si el brazo se tensa, baja el tempo.',
      { fig: [2] },
    ],
  ],
  songs: [],
});

/* ---------- Pentatónica: las cinco cajas ---------- */
/** Las cinco posiciones de la pentatónica de La menor, de grave a agudo dentro de cada caja. */
const PENTA_BOXES = {
  1: [
    [6, 5],
    [6, 8],
    [5, 5],
    [5, 7],
    [4, 5],
    [4, 7],
    [3, 5],
    [3, 7],
    [2, 5],
    [2, 8],
    [1, 5],
    [1, 8],
  ],
  2: [
    [6, 8],
    [6, 10],
    [5, 7],
    [5, 10],
    [4, 7],
    [4, 10],
    [3, 7],
    [3, 9],
    [2, 8],
    [2, 10],
    [1, 8],
    [1, 10],
  ],
  3: [
    [6, 10],
    [6, 12],
    [5, 10],
    [5, 12],
    [4, 10],
    [4, 12],
    [3, 9],
    [3, 12],
    [2, 10],
    [2, 13],
    [1, 10],
    [1, 12],
  ],
  4: [
    [6, 12],
    [6, 15],
    [5, 12],
    [5, 15],
    [4, 12],
    [4, 14],
    [3, 12],
    [3, 14],
    [2, 13],
    [2, 15],
    [1, 12],
    [1, 15],
  ],
  5: [
    [6, 3],
    [6, 5],
    [5, 3],
    [5, 5],
    [4, 2],
    [4, 5],
    [3, 2],
    [3, 5],
    [2, 3],
    [2, 5],
    [1, 3],
    [1, 5],
  ],
};
/** Sube por una caja en corcheas, empezando en el pulso b0. */
const boxRun = (k, b0) => PENTA_BOXES[k].map(([s, f], i) => [b0 + i * 0.5, s, f, { box: k }]);

add('penta-cajas', {
  title: 'Pentatónica: cajas 2 y 3',
  kind: 'ejercicio',
  dur: '9 min',
  fig: 'pentaMap',
  bpm: 70,
  goal: 'Salir de la caja 1 y tocar la pentatónica de La menor más arriba del mástil.',
  yt: 'pentatonica+5+posiciones+guitarra+la+menor',
  jam: true,
  notes: [...boxRun(2, 0), ...boxRun(3, 7)],
  steps: [
    [
      'La pentatónica de La menor no vive solo en el traste 5: sus cinco notas se repiten por todo el mástil y forman cinco cajas que se enganchan una con otra.',
      { fig: [1, 2, 3, 4, 5] },
    ],
    [
      'La caja 2 empieza donde termina la caja 1: las notas del traste 8 de la sexta y la primera cuerda son el borde que comparten.',
      {
        fig: [1, 2],
        p: [
          [6, 8],
          [1, 8],
        ],
      },
    ],
    ['Sube por la caja 2, dos notas por cuerda.', { fig: [2], p: PENTA_BOXES[2] }],
    [
      'La caja 3 sigue hacia el traste 10. Fíjate en la tercera cuerda: ahí la forma se corre un traste hacia atrás.',
      { fig: [3], p: PENTA_BOXES[3] },
    ],
    [
      'Toca las dos cajas de grave a agudo. Después pulsa «Base para improvisar» y prueba a moverte entre la caja 1 y la 3.',
      {},
    ],
  ],
  songs: [
    [
      'Stairway to Heaven (solo)',
      'Led Zeppelin',
      'El solo recorre varias cajas de La menor.',
      'stairway+to+heaven+solo+guitarra+tutorial',
    ],
  ],
});
add('penta-mastil', {
  title: 'Pentatónica: cajas 4 y 5, todo el mástil',
  kind: 'ejercicio',
  dur: '10 min',
  fig: 'pentaMap',
  bpm: 70,
  goal: 'Completar las cinco cajas y verlas como un solo mapa del mástil.',
  yt: 'pentatonica+todo+el+mastil+conectar+posiciones',
  jam: true,
  notes: [...boxRun(4, 0), ...boxRun(5, 7)],
  steps: [
    [
      'La caja 4 empieza en el traste 12, donde el mástil vuelve a empezar una octava más arriba.',
      { fig: [4], p: PENTA_BOXES[4] },
    ],
    [
      'La caja 5 se puede tocar en el traste 15 o una octava más abajo, entre los trastes 2 y 5, justo debajo de la caja 1. Aquí la tocas abajo.',
      { fig: [5], p: PENTA_BOXES[5] },
    ],
    [
      'Ahora tienes el mapa completo: caja 5, 1, 2, 3 y 4, y vuelta a empezar en el 17. Las tónicas, las notas La, te sirven de ancla en cada caja.',
      { fig: [1, 2, 3, 4, 5] },
    ],
    [
      'Toca las dos cajas y luego improvisa con la base cambiando de caja a mitad de una frase.',
      {},
    ],
  ],
  songs: [],
});

/* ---------- Teoría: intervalos y armonía ---------- */
add('intervalos', {
  title: 'Intervalos: la distancia entre notas',
  kind: 'ejercicio',
  dur: '8 min',
  fig: 'intervalos',
  bpm: 60,
  goal: 'Reconocer en el mástil la forma de las terceras, la cuarta, la quinta y la octava.',
  yt: 'intervalos+musicales+guitarra+explicacion',
  notes: [
    [0, 6, 5, { lab: 'R' }],
    [1, 6, 8, { lab: 'b3' }],
    [2, 6, 5, { lab: 'R' }],
    [3, 5, 4, { lab: '3' }],
    [4, 6, 5, { lab: 'R' }],
    [5, 5, 5, { lab: '4' }],
    [6, 6, 5, { lab: 'R' }],
    [7, 5, 7, { lab: '5' }],
    [8, 6, 5, { lab: 'R' }],
    [9, 4, 7, { lab: '8' }],
  ],
  steps: [
    [
      'Un intervalo es la distancia entre dos notas, medida en semitonos. En la guitarra un semitono es un traste.',
      {},
    ],
    [
      'Parte siempre de la tónica, la R: aquí La, en el traste 5 de la sexta cuerda.',
      { fig: [1], p: [[6, 5]] },
    ],
    [
      'La tercera menor está a 3 semitonos y suena triste; la tercera mayor, a 4, suena alegre. Esa nota decide si un acorde es menor o mayor.',
      {
        fig: [2],
        p: [
          [6, 8],
          [5, 4],
        ],
      },
    ],
    [
      'La cuarta está a 5 semitonos y la quinta a 7. La quinta es la nota que acompaña a la tónica en los power chords.',
      {
        fig: [3],
        p: [
          [5, 5],
          [5, 7],
        ],
      },
    ],
    [
      'La octava, a 12 semitonos, es la misma nota más aguda: dos cuerdas más arriba y dos trastes a la derecha.',
      {
        fig: [4],
        p: [
          [6, 5],
          [4, 7],
        ],
      },
    ],
    ['Toca cada intervalo alternando con la tónica y escucha cómo cambia el color.', {}],
  ],
  songs: [],
});
add('armonia', {
  title: 'Los acordes de una tonalidad',
  kind: 'ejercicio',
  dur: '9 min',
  fig: 'armonia',
  bpm: 60,
  goal: 'Saber qué acordes caben en Do mayor y por qué la progresión I–V–vi–IV suena tan bien.',
  yt: 'armonia+acordes+de+la+tonalidad+guitarra+grados',
  notes: [
    [0, 5, 3, { lab: 'I' }],
    [1, 5, 5, { lab: 'ii' }],
    [2, 5, 7, { lab: 'iii' }],
    [3, 5, 8, { lab: 'IV' }],
    [4, 5, 10, { lab: 'V' }],
    [5, 5, 12, { lab: 'vi' }],
    [6, 5, 14, { lab: 'vii°' }],
    [8, 5, 3, { lab: 'I' }],
    [9, 6, 3, { lab: 'V' }],
    [10, 6, 5, { lab: 'vi' }],
    [11, 6, 1, { lab: 'IV' }],
  ],
  steps: [
    [
      'Cada nota de la escala mayor da un acorde. En Do mayor son siete: Do, Re menor, Mi menor, Fa, Sol, La menor y Si disminuido.',
      { fig: [1, 2, 3] },
    ],
    ['Se numeran con números romanos. En mayúscula los mayores: I, IV y V.', { fig: [1] }],
    ['En minúscula los menores: ii, iii y vi.', { fig: [2] }],
    ['El vii° es disminuido: suena tenso y se usa poco en el pop y el rock.', { fig: [3] }],
    [
      'Como los números no dependen del tono, la misma progresión sirve en cualquier tonalidad. I–V–vi–IV en Do es Do, Sol, La menor y Fa; en Sol es Sol, Re, Mi menor y Do, la que ya tocaste.',
      { fig: [4] },
    ],
    [
      'Toca la fundamental de cada grado en la quinta cuerda y luego la progresión I–V–vi–IV en la sexta y la quinta.',
      {},
    ],
  ],
  songs: [['Let It Be', 'The Beatles', 'I–V–vi–IV en Do.', 'let+it+be+guitarra+acordes+tutorial']],
});

/* ---------- Oído ---------- */
const NOTE_HINT = 'Búscala en la 1ª cuerda, entre el aire y el traste 5',
  NOTE_HINT2 = 'Búscala en la 2ª cuerda, entre el aire y el traste 3',
  INT_HINT = 'Sonó La y luego otra nota: búscala en la 5ª cuerda, hasta el traste 12';
add('oido-notas', {
  title: 'Encuentra la nota de oído',
  kind: 'ejercicio',
  dur: '8 min',
  bpm: 60,
  goal: 'Escuchar una nota y encontrarla en la guitarra sin verla escrita.',
  yt: 'entrenamiento+auditivo+guitarra+encontrar+notas+de+oido',
  notes: [
    ...[0, 3, 5, 1, 3, 0, 5, 1].map((f, i) => [
      i,
      1,
      f,
      { ear: { hint: NOTE_HINT, range: [0, 5] } },
    ]),
    ...[0, 3, 1, 3].map((f, i) => [8 + i, 2, f, { ear: { hint: NOTE_HINT2, range: [0, 3] } }]),
  ],
  steps: [
    [
      'Aquí no ves la nota: la oyes. La app toca una nota y tú la buscas en la guitarra hasta que coincida.',
      {},
    ],
    [
      'Empieza por la primera cuerda, entre el aire y el traste 5. Solo usamos Mi, Fa, Sol y La.',
      {
        s: [1],
        p: [
          [1, 0],
          [1, 1],
          [1, 3],
          [1, 5],
        ],
      },
    ],
    [
      'Truco: toca una nota y pregúntate si la que buscas es más aguda o más grave. Muévete hacia ese lado.',
      {},
    ],
    [
      'Si fallas, la nota suena otra vez para que compares. Con «Repetir sonido» la escuchas cuando quieras.',
      {},
    ],
    [
      'Usa auriculares si tocas con micrófono: así el micrófono no confunde la nota de la app con la tuya.',
      {},
    ],
  ],
  songs: [],
});
add('oido-intervalos', {
  title: 'Reconoce intervalos de oído',
  kind: 'ejercicio',
  dur: '9 min',
  bpm: 60,
  goal: 'Oír dos notas y encontrar la segunda partiendo de la primera.',
  yt: 'entrenamiento+auditivo+intervalos+guitarra',
  notes: [
    [3, 'b3'],
    [4, '3'],
    [7, '5'],
    [5, '4'],
    [12, '8'],
    [4, '3'],
    [3, 'b3'],
    [7, '5'],
  ].map(([f, lab], i) => [
    i,
    5,
    f,
    { lab, ear: { hint: INT_HINT, range: [0, 12], before: [[5, 0]] } },
  ]),
  steps: [
    [
      'Primero suena La, la quinta cuerda al aire, y luego otra nota. Tu trabajo es encontrar la segunda en la misma cuerda.',
      { p: [[5, 0]] },
    ],
    [
      'Las distancias son las de la lección de intervalos: tercera menor, tercera mayor, cuarta, quinta y octava.',
      {
        p: [
          [5, 3],
          [5, 4],
          [5, 5],
          [5, 7],
          [5, 12],
        ],
      },
    ],
    [
      'Una pista para cada una: la tercera menor suena triste; la mayor, alegre; la quinta, firme como un power chord; la octava, la misma nota más aguda.',
      {},
    ],
    [
      'Cuando aciertes, el nombre del intervalo aparece en la tablatura. Con práctica lo reconocerás antes de tocar.',
      {},
    ],
  ],
  songs: [],
});

/* ---------- Improvisación en Mi ---------- */
add('jam-mi', {
  title: 'Blues en Mi con cuerdas al aire',
  kind: 'teoria',
  dur: '10 min',
  jam: 'E',
  goal: 'Improvisar en Mi, el tono más guitarrero, usando las cuerdas al aire.',
  yt: 'improvisar+blues+en+mi+pentatonica+cuerdas+al+aire',
  steps: [
    [
      'Mi es el tono favorito del blues en guitarra: la tónica es la sexta cuerda al aire y suena enorme.',
      { s: [6], p: [[6, 0]] },
    ],
    [
      'La caja 1 de la pentatónica de Mi menor está entre el aire y el traste 3. Fíjate: es la caja de La, cinco trastes más abajo.',
      {
        p: [
          [6, 0],
          [6, 3],
          [5, 0],
          [5, 2],
          [4, 0],
          [4, 2],
          [3, 0],
          [3, 2],
          [2, 0],
          [2, 3],
          [1, 0],
          [1, 3],
        ],
      },
    ],
    [
      'Pulsa «Base para improvisar». Ya está elegido el tono de Mi; prueba con el tempo lento y súbelo cuando te sientas cómodo.',
      {},
    ],
    [
      'Las cuerdas al aire te dan tiempo para mover la mano: toca una al aire mientras buscas la siguiente nota.',
      {},
    ],
  ],
  songs: [
    [
      'Pride and Joy',
      'Stevie Ray Vaughan',
      'Un blues en Mi lleno de cuerdas al aire.',
      'pride+and+joy+guitarra+tutorial',
    ],
  ],
});

const LEVELS = [
  {
    t: 'Preparación',
    sub: 'Tu equipo, la postura y cómo leer',
    c: ['#ff9a3d', '#ff3d2e'],
    ids: ['partes', 'ampli', 'postura', 'afinar', 'tab'],
  },
  {
    t: 'Bases',
    sub: 'Púa, dedos y tu primer riff',
    c: ['#ffc14a', '#ff6a2e'],
    ids: ['pua', 'arana', 'riff'],
  },
  {
    t: 'Acordes abiertos',
    sub: 'Mi menor, La menor, Do, Sol y Re',
    c: ['#ff7aa2', '#d6246e'],
    ids: ['em-am', 'do-sol', 'progresion'],
  },
  {
    t: 'Ritmo y rasgueo',
    sub: 'Pulso, patrones y cambios',
    c: ['#ffd84a', '#e08a00'],
    ids: ['pulso', 'patron', 'cambios-ritmo', 'semicorcheas'],
  },
  {
    t: 'Acordes de rock',
    sub: 'Power chords y palm muting',
    c: ['#8b6dff', '#4527ff'],
    ids: ['power', 'palm', 'galope', 'cambios'],
  },
  {
    t: 'Acordes con cejilla',
    sub: 'Fa, Si menor y formas móviles',
    c: ['#ff9f6b', '#c2410c'],
    ids: ['fa', 'sim', 'moviles'],
  },
  {
    t: 'Técnica',
    sub: 'Ligados, slides y bends',
    c: ['#2fd0d0', '#2f6bff'],
    ids: ['ligados', 'slides', 'bends'],
  },
  {
    t: 'Teoría aplicada',
    sub: 'Notas y escalas en el mástil',
    c: ['#ff6aa8', '#a332ff'],
    ids: ['notas', 'penta', 'mayor', 'intervalos', 'armonia'],
  },
  {
    t: 'Oído',
    sub: 'Notas e intervalos sin mirar',
    c: ['#b48cff', '#6d28d9'],
    ids: ['oido-notas', 'oido-intervalos'],
  },
  {
    t: 'Improvisación y solos',
    sub: 'Blues, licks, las cinco cajas y bases',
    c: ['#3ddc84', '#0b8a6a'],
    ids: ['blues', 'licks', 'frases', 'penta-cajas', 'penta-mastil', 'jam', 'jam-mi'],
  },
  {
    t: 'Avanzado',
    sub: 'Legato, tapping y sweep',
    c: ['#3a3a48', '#0c0c12'],
    ids: ['legato', 'tapping', 'sweep'],
  },
];
LEVELS.forEach((lv, i) =>
  lv.ids.forEach((id) => {
    L[id].level = i;
    L[id].levelName = lv.t;
  })
);

/* ---------- Figuras SVG con puntos resaltables ---------- */
const badge = (k, x, y, tx, ty) =>
  `<g class="bd" data-b="${k}"><line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}"/><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 4.5}">${k}</text></g>`;
const smooth = (pts) => {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] || p2;
    d += `C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  return d + 'Z';
};
const X = (x) => 200 + x * 16,
  Y = (y) => 160 - y * 16;
function parts() {
  const B = [
    ['M', -9, 0],
    ['C', -9, -4.6, -6, -6.9, -2, -6.4],
    ['C', 1, -6, 2.2, -4.2, 4, -4.1],
    ['C', 6, -4, 8.3, -5.6, 10, -4.9],
    ['C', 11.1, -4.4, 10.6, -2.6, 8.6, -2.05],
    ['L', 8.6, 2.05],
    ['C', 10.6, 2.6, 12.2, 3.7, 11.8, 4.9],
    ['C', 11.3, 6.1, 9, 5.7, 7.5, 4.7],
    ['C', 5.5, 3.7, 3, 4.5, 1.5, 5.5],
    ['C', -1, 7.1, -6, 7.3, -8, 4.6],
    ['C', -9.2, 3, -9, 1.5, -9, 0],
  ];
  const body =
    B.map(([c, ...n]) => c + n.map((v, i) => (i % 2 ? Y(v) : X(v))).join(',')).join(' ') + 'Z';
  const guard = smooth(
    [
      [-5.4, 0.6],
      [-4.2, -2.6],
      [-0.5, -3.6],
      [4, -3.2],
      [7.2, -1.8],
      [8.5, -1.4],
      [8.5, 1.4],
      [7.4, 3.1],
      [4, 3.6],
      [0.5, 4.6],
      [-3.2, 4.1],
    ].map(([x, y]) => [X(x), Y(y)])
  );
  const S = 22,
    fx = (f) => S - S * (1 - Math.pow(2, -f / 12)),
    w = (x) => 0.83 + (0.27 * (S - x)) / (S - 6.2);
  let frets = '';
  for (let f = 1; f <= 21; f++) {
    const x = fx(f);
    frets += `<line x1="${X(x)}" x2="${X(x)}" y1="${Y(w(x))}" y2="${Y(-w(x))}"/>`;
  }
  let dots = '';
  [3, 5, 7, 9, 15, 17, 19, 21].forEach(
    (f) => (dots += `<circle cx="${X((fx(f) + fx(f - 1)) / 2)}" cy="160" r="2.6"/>`)
  );
  const m12 = X((fx(12) + fx(11)) / 2);
  dots += `<circle cx="${m12}" cy="153" r="2.6"/><circle cx="${m12}" cy="167" r="2.6"/>`;
  const head = smooth(
    [
      [22, -0.83],
      [24.5, -0.95],
      [27.5, -1.3],
      [29.6, -1],
      [30, 0.2],
      [28.8, 1.85],
      [26.8, 2.1],
      [24.6, 1.45],
      [22.6, 0.95],
      [22, 0.83],
    ].map(([x, y]) => [X(x), Y(y)])
  );
  let tun = '',
    str = '';
  for (let s = 1; s <= 6; s++) {
    const i = 6 - s,
      px = 23.3 + i * 1.08,
      py = 0.62 + i * 0.21;
    tun += `<circle cx="${X(px)}" cy="${Y(py)}" r="3.2"/><rect x="${X(px) - 4}" y="${Y(py + 1.5)}" width="8" height="12" rx="3"/>`;
    str += `<polyline points="${X(-0.1)},${Y(-1.05 + i * 0.42)} ${X(22.05)},${Y(-0.7 + i * 0.28)} ${X(px)},${Y(py)}"/>`;
  }
  let pu = '';
  [
    [7.3, 0],
    [4.9, 0],
    [2.1, 0.12],
  ].forEach(
    ([x, r]) =>
      (pu += `<rect x="${X(x) - 6}" y="${Y(1.45)}" width="12" height="46" rx="5" transform="rotate(${-r * 57},${X(x)},160)"/>`)
  );
  return `<svg viewBox="0 0 720 320" class="figsvg" role="img" aria-label="Partes de la guitarra eléctrica">
      <g class="hs" data-h="1"><path d="${body}" fill="#b3122a"/></g>
      <path d="${guard}" fill="#17171c"/>
      <g class="hs" data-h="2"><path d="M${X(7.6)},${Y(1.12)}L${X(22.1)},${Y(0.86)}L${X(22.1)},${Y(-0.86)}L${X(7.6)},${Y(-1.12)}Z" fill="#c99350"/><path d="M${X(6.2)},${Y(1.1)}L${X(22)},${Y(0.83)}L${X(22)},${Y(-0.83)}L${X(6.2)},${Y(-1.1)}Z" fill="#3a2114"/></g>
      <g class="hs fr" data-h="3">${frets}</g><g fill="#e9e6df">${dots}</g>
      <g class="hs" data-h="4"><path d="${head}" fill="#c99350"/><g fill="#d8d8d8">${tun}</g></g>
      <g class="hs" data-h="5"><rect x="${X(22) - 2}" y="${Y(0.9)}" width="5" height="${1.8 * 16}" fill="#efe6d0"/></g>
      <g class="hs" data-h="6" fill="#1d1d22">${pu}</g>
      <g class="hs" data-h="7"><rect x="${X(-0.4) - 13}" y="${Y(1.6)}" width="27" height="51" rx="3" fill="#cfcfd2"/></g>
      <g class="hs" data-h="8"><rect x="${X(1.2) - 7}" y="${Y(-3.3) - 2}" width="14" height="4" rx="2" fill="#cfcfd2" transform="rotate(-28,${X(1.2)},${Y(-3.3)})"/></g>
      <g class="hs" data-h="9" fill="#1d1d22" stroke="#555">${[
        [-1.2, -2.9],
        [-2.7, -2.4],
        [-4, -1.6],
      ]
        .map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="8"/>`)
        .join('')}</g>
      <g class="hs" data-h="10"><circle cx="${X(-4.2)}" cy="${Y(-6.15)}" r="6" fill="#cfcfd2"/></g>
      <g class="hs" data-h="11"><path d="M${X(-0.9)},${Y(-1.6)} Q${X(-1.5)},${Y(-4)} ${X(-4.6)},${Y(-4.7)}" fill="none" stroke="#cfcfd2" stroke-width="3" stroke-linecap="round"/></g>
      <g fill="none" stroke="#e6e6e6" stroke-width=".8" opacity=".85">${str}</g>
      ${badge(1, 40, 40, 90, 92)}${badge(2, 420, 228, 420, 175)}${badge(3, 470, 92, 470, 148)}${badge(4, 660, 52, 640, 132)}${badge(5, 552, 228, 552, 175)}${badge(6, 300, 22, 291, 136)}${badge(7, 194, 300, 194, 186)}${badge(8, 262, 300, 219, 214)}${badge(9, 140, 300, 157, 212)}${badge(10, 80, 300, 133, 259)}${badge(11, 34, 236, 128, 236)}
    </svg>`;
}
function amp() {
  const k = (x, lab, h) =>
    `<g class="hs" data-h="${h}"><circle cx="${x}" cy="128" r="24" fill="#18181c" stroke="#3a3a42" stroke-width="3"/><line x1="${x}" y1="128" x2="${x - 10}" y2="110" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g><text class="lb" x="${x}" y="176">${lab}</text>`;
  return `<svg viewBox="0 0 720 240" class="figsvg" role="img" aria-label="Panel de un amplificador">
      <rect x="20" y="40" width="680" height="170" rx="16" fill="#151518"/><rect x="36" y="76" width="648" height="118" rx="8" fill="#2c2c31"/>
      <text x="44" y="64" class="lb" style="text-anchor:start;font-size:15px;fill:#ffb347">AMPLI DE PRÁCTICA</text>
      <g class="hs" data-h="1"><circle cx="86" cy="128" r="14" fill="#cfcfd2"/><circle cx="86" cy="128" r="6" fill="#111"/></g><text class="lb" x="86" y="176">Entrada</text>
      ${k(176, 'Ganancia', 2)}
      <g class="hs" data-h="3">${[270, 340, 410].map((x) => `<circle cx="${x}" cy="128" r="22" fill="#18181c" stroke="#3a3a42" stroke-width="3"/><line x1="${x}" y1="128" x2="${x}" y2="108" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>
      <text class="lb" x="270" y="176">Graves</text><text class="lb" x="340" y="176">Medios</text><text class="lb" x="410" y="176">Agudos</text>
      ${k(510, 'Volumen', 4)}
      <g class="hs" data-h="5"><rect x="594" y="104" width="30" height="48" rx="6" fill="#111"/><rect x="600" y="110" width="18" height="18" rx="4" fill="#e9e6df"/></g><text class="lb" x="609" y="176">Canal</text><text class="lb" x="650" y="114" style="font-size:11px">DIST.</text><text class="lb" x="652" y="150" style="font-size:11px">LIMPIO</text>
      ${badge(1, 86, 24, 86, 110)}${badge(2, 176, 24, 176, 100)}${badge(3, 340, 24, 340, 102)}${badge(4, 510, 24, 510, 100)}${badge(5, 609, 24, 609, 100)}
    </svg>`;
}
function hands() {
  let fb = '<rect x="30" y="60" width="370" height="130" rx="6" fill="#3a2114"/>';
  [30, 120, 210, 300, 390].forEach(
    (x, i) =>
      (fb += `<rect x="${x + (i ? 0 : 0)}" y="58" width="${i ? 4 : 8}" height="134" fill="${i ? '#d8d8d8' : '#efe6d0'}"/>`)
  );
  for (let s = 0; s < 6; s++)
    fb += `<line x1="20" x2="410" y1="${70 + s * 22}" y2="${70 + s * 22}" stroke="#e6e6e6" stroke-width="${1 + s * 0.35}"/>`;
  const fing = [
    [75, '1'],
    [165, '2'],
    [255, '3'],
    [345, '4'],
  ]
    .map(
      ([x, n], i) =>
        `<circle cx="${x + 20}" cy="114" r="15" fill="${['#ff5468', '#ffa43a', '#4fd97f', '#45a8ff'][i]}"/><text x="${x + 20}" y="119.5" class="fn">${n}</text>`
    )
    .join('');
  return `<svg viewBox="0 0 720 270" class="figsvg" role="img" aria-label="Numeración de los dedos y cómo tomar la púa">
      ${fb}<g class="hs" data-h="1">${fing}</g>
      <g class="hs" data-h="2"><ellipse cx="190" cy="226" rx="34" ry="16" fill="none" stroke="#e9e6df" stroke-width="2.5" stroke-dasharray="6 5"/></g><text class="lb" x="190" y="258">pulgar detrás del mástil</text>
      <text class="lb" x="70" y="46">índice</text><text class="lb" x="185" y="46">medio</text><text class="lb" x="275" y="46">anular</text><text class="lb" x="365" y="46">meñique</text>
      <g transform="translate(470,40)"><g class="hs" data-h="4"><path d="M100 196C70 168 40 124 40 92 40 64 66 48 100 48s60 16 60 44c0 32-30 76-60 104Z" fill="#ff4d2d"/></g>
        <g class="hs" data-h="3"><ellipse cx="100" cy="92" rx="70" ry="42" fill="#e8c4a8" opacity=".92"/><ellipse cx="100" cy="86" rx="40" ry="20" fill="#d9a988"/></g>
        <path d="M180 150v44" stroke="#fff" stroke-width="2"/><path d="M174 150h12M174 194h12" stroke="#fff" stroke-width="2"/><text class="lb" x="214" y="177">2–3 mm</text></g>
      <text class="lb" x="570" y="30">pulgar + costado del índice</text>
      ${badge(1, 24, 30, 76, 104)}${badge(2, 120, 226, 156, 226)}${badge(3, 680, 70, 630, 120)}${badge(4, 690, 210, 664, 222)}
    </svg>`;
}
function tab() {
  let ln = '';
  const nm = ['e', 'B', 'G', 'D', 'A', 'E'];
  for (let s = 0; s < 6; s++)
    ln += `<line x1="70" x2="690" y1="${50 + s * 24}" y2="${50 + s * 24}" stroke="#56565f" stroke-width="1.5"/><text x="50" y="${55 + s * 24}" class="tn">${nm[s]}</text>`;
  const n = (x, s, t, h) =>
    `<g${h ? ` class="hs" data-h="${h}"` : ''}><rect x="${x - 11}" y="${38 + s * 24}" width="22" height="24" fill="#111117"/><text x="${x}" y="${56 + s * 24}" class="tnum">${t}</text></g>`;
  return `<svg viewBox="0 0 720 240" class="figsvg" role="img" aria-label="Cómo leer una tablatura">
      <g class="hs" data-h="1"><rect x="36" y="38" width="30" height="148" rx="6" fill="none" stroke="transparent" stroke-width="2"/></g>${ln}
      ${n(130, 0, 0, 3)}${n(200, 0, 3, 2)}${n(270, 0, 5)}${n(340, 1, 5)}${n(410, 1, 3)}
      <g class="hs" data-h="5">${n(520, 4, 7)}${n(520, 5, 5)}</g>${n(600, 2, 2)}
      <g class="hs" data-h="4"><path d="M90 214H660" stroke="#e9e6df" stroke-width="2.5"/><path d="M650 206l12 8-12 8" fill="none" stroke="#e9e6df" stroke-width="2.5"/></g>
      ${badge(1, 22, 26, 40, 44)}${badge(2, 200, 18, 200, 38)}${badge(3, 130, 18, 130, 38)}${badge(4, 376, 230, 376, 214)}${badge(5, 576, 230, 530, 186)}
    </svg>`;
}
function power() {
  const board = (ox, f0, label) => {
    let g = `<rect x="${ox}" y="50" width="260" height="132" rx="6" fill="#3a2114"/>`;
    for (let k = 0; k <= 4; k++)
      g += `<rect x="${ox + k * 65}" y="48" width="${k ? 3 : 7}" height="136" fill="${k || f0 ? '#d8d8d8' : '#efe6d0'}"/><text x="${ox + k * 65 + 32}" y="204" class="lb">${f0 + k + 1}</text>`;
    for (let s = 0; s < 6; s++)
      g += `<line x1="${ox - 8}" x2="${ox + 268}" y1="${61 + s * 22}" y2="${61 + s * 22}" stroke="#e6e6e6" stroke-width="${1 + s * 0.35}"/>`;
    return (
      g + `<text x="${ox + 130}" y="34" class="lb" style="font-size:16px;fill:#fff">${label}</text>`
    );
  };
  const dot = (x, y, t, c) =>
    `<circle cx="${x}" cy="${y}" r="14" fill="${c}"/><text x="${x}" y="${y + 5}" class="fn">${t}</text>`;
  return `<svg viewBox="0 0 720 230" class="figsvg" role="img" aria-label="Forma de power chord">
      ${board(40, 0, 'E5: sexta al aire + quinta en el 2')}${board(410, 2, 'G5: la misma forma en el traste 3')}
      <g class="hs" data-h="1">${dot(30, 171, '0', '#ff5468')}${dot(442, 171, '1', '#ff5468')}</g>
      <g class="hs" data-h="2">${dot(137, 149, '3', '#ffd84a')}${dot(572, 149, '3', '#ffd84a')}</g>
      <g class="hs" data-h="3"><path d="M318 116H392" stroke="#e9e6df" stroke-width="3"/><path d="M384 108l10 8-10 8" fill="none" stroke="#e9e6df" stroke-width="3"/></g>
      ${badge(1, 30, 212, 30, 186)}${badge(2, 160, 212, 140, 164)}${badge(3, 355, 90, 355, 112)}
    </svg>`;
}
function blues() {
  const rows = [
      ['A7', 'A7', 'A7', 'A7'],
      ['D7', 'D7', 'A7', 'A7'],
      ['E7', 'D7', 'A7', 'E7'],
    ],
    deg = { A7: 'I', D7: 'IV', E7: 'V' },
    col = { A7: '#ff5468', D7: '#ffd84a', E7: '#45a8ff' };
  let g = '';
  rows.forEach((r, i) => {
    g += `<g class="hs" data-h="${i + 1}">`;
    r.forEach((c, j) => {
      if (i === 2 && j === 3) return;
      g += `<rect x="${70 + j * 150}" y="${30 + i * 64}" width="140" height="54" rx="10" fill="#1c1c24" stroke="${col[c]}" stroke-width="2"/><text x="${140 + j * 150}" y="${62 + i * 64}" class="ch">${c}</text><text x="${196 + j * 150}" y="${48 + i * 64}" class="dg">${deg[c]}</text>`;
    });
    g += '</g>';
  });
  g += `<g class="hs" data-h="4"><rect x="520" y="158" width="140" height="54" rx="10" fill="#1c1c24" stroke="#45a8ff" stroke-width="2"/><text x="590" y="190" class="ch">E7</text><text x="646" y="176" class="dg">V</text></g>`;
  return `<svg viewBox="0 0 720 230" class="figsvg" role="img" aria-label="Blues de 12 compases en La">${g}
      ${badge(1, 36, 57, 70, 57)}${badge(2, 36, 121, 70, 121)}${badge(3, 36, 185, 70, 185)}${badge(4, 690, 140, 650, 160)}</svg>`;
}
/* Diagrama de acorde: cuerdas en vertical (sexta a la izquierda), trastes en horizontal. */
const FINGER = ['#ff5468', '#ffa43a', '#4fd97f', '#45a8ff'];
function chordBox(ch, ox, oy, { h, hx, ho } = {}) {
  const { pos, fing } = CHORDS[ch],
    fretted = pos.map(([, f]) => f).filter((f) => f > 0),
    // Si el acorde no cabe en los trastes 1-4, el diagrama empieza en su traste más bajo.
    base = Math.max(...fretted) > 4 ? Math.min(...fretted) : 1,
    sx = (s) => ox + (6 - s) * 24,
    fy = (f) => oy + (f - base + 0.5) * 32;
  let g = `<text x="${ox + 60}" y="${oy - 40}" class="ch" text-anchor="middle">${label(ch)}</text><text x="${ox + 60}" y="${oy + 152}" class="lb" text-anchor="middle">${NAME[ch]}</text>`;
  g +=
    base === 1
      ? `<rect x="${ox - 3}" y="${oy - 6}" width="126" height="7" rx="2" fill="#efe6d0"/>`
      : `<line x1="${ox}" x2="${ox + 120}" y1="${oy}" y2="${oy}" stroke="#8d8d9a" stroke-width="2"/><text x="${ox - 18}" y="${oy + 21}" class="lb" text-anchor="end">${base}fr</text>`;
  for (let f = 1; f <= 4; f++)
    g += `<line x1="${ox}" x2="${ox + 120}" y1="${oy + f * 32}" y2="${oy + f * 32}" stroke="#8d8d9a" stroke-width="2"/>`;
  for (let s = 1; s <= 6; s++)
    g += `<line x1="${sx(s)}" x2="${sx(s)}" y1="${oy}" y2="${oy + 128}" stroke="#e6e6e6" stroke-width="${1 + (s - 1) * 0.35}"/>`;
  let open = '',
    mute = '',
    dots = '';
  // Cejilla: el dedo 1 sobre varias cuerdas del mismo traste se dibuja como una barra.
  const barreFret = Math.min(...fretted),
    barre = pos.filter(([q, f]) => f === barreFret && fing[q] === 1).map(([q]) => q);
  if (barre.length > 1) {
    const x0 = sx(Math.max(...barre)),
      x1 = sx(Math.min(...barre));
    dots += `<rect x="${x0 - 11}" y="${fy(barreFret) - 11}" width="${x1 - x0 + 22}" height="22" rx="11" fill="${FINGER[0]}"/><text x="${(x0 + x1) / 2}" y="${fy(barreFret) + 5}" class="fn" text-anchor="middle">1</text>`;
  }
  for (let s = 1; s <= 6; s++) {
    const p = pos.find(([q]) => q === s);
    if (!p)
      mute += `<path d="M${sx(s) - 6} ${oy - 26}l12 12M${sx(s) + 6} ${oy - 26}l-12 12" stroke="#ff5468" stroke-width="2.5"/>`;
    else if (p[1] === 0)
      open += `<circle cx="${sx(s)}" cy="${oy - 20}" r="6.5" fill="none" stroke="#e6e6e6" stroke-width="2"/>`;
    else if (!(barre.length > 1 && barre.includes(s))) {
      const k = fing[s];
      dots += `<circle cx="${sx(s)}" cy="${fy(p[1])}" r="11" fill="${FINGER[k - 1]}"/><text x="${sx(s)}" y="${fy(p[1]) + 5}" class="fn" text-anchor="middle">${k}</text>`;
    }
  }
  const wrap = (k, x) => (k ? `<g class="hs" data-h="${k}">${x}</g>` : x);
  return wrap(h, g + wrap(hx, mute) + wrap(ho, open) + dots);
}
const chordsA = () =>
  `<svg viewBox="0 0 620 260" class="figsvg" role="img" aria-label="Diagramas de Mi menor y La menor">
    <g class="hs" data-h="1"><text x="70" y="50" class="lb" text-anchor="middle">6ª</text><text x="190" y="50" class="lb" text-anchor="middle">1ª</text><text x="50" y="142" class="lb" text-anchor="end">traste 2</text></g>
    ${chordBox('Em', 70, 90, { h: 2 })}${chordBox('Am', 260, 90, { h: 3 })}
    <g class="hs" data-h="4" transform="translate(420,60)"><rect x="0" y="96" width="180" height="10" rx="3" fill="#3a2114"/><rect x="88" y="84" width="6" height="22" fill="#d8d8d8"/><path d="M20 20C40 10 70 20 76 60s-2 34-6 36" fill="none" stroke="#e8c4a8" stroke-width="18" stroke-linecap="round"/><text x="90" y="140" class="lb" text-anchor="middle">punta, detrás del traste</text></g>
    ${badge(1, 22, 100, 22, 124)}${badge(4, 600, 50, 560, 90)}
  </svg>`;
const chordsB = () =>
  `<svg viewBox="40 0 580 260" class="figsvg" role="img" aria-label="Diagramas de Do mayor y Sol mayor">
    ${chordBox('C', 140, 90, { h: 1, hx: 2 })}${chordBox('G', 400, 90, { h: 3, ho: 4 })}
    ${badge(2, 100, 64, 136, 70)}${badge(4, 580, 64, 546, 70)}
  </svg>`;
const chordsC = () => {
  const xs = [30, 205, 380, 555],
    seq = ['G', 'D', 'Em', 'C'],
    hs = [2, 1, 3, 4],
    deg = ['I', 'V', 'vi', 'IV'];
  let g = seq.map((c, i) => chordBox(c, xs[i] + 10, 92, { h: hs[i] })).join('');
  g += `<g class="hs" data-h="5">${deg.map((d, i) => `<text x="${xs[i] + 70}" y="20" class="dg" text-anchor="middle" style="font-size:15px">${d}</text>`).join('')}${[0, 1, 2].map((i) => `<path d="M${xs[i] + 145} 150h20m-7-6 7 6-7 6" fill="none" stroke="#e9e6df" stroke-width="2.5"/>`).join('')}</g>`;
  return `<svg viewBox="0 0 720 260" class="figsvg" role="img" aria-label="Progresión Sol, Re, Mi menor, Do">${g}</svg>`;
};
function strumFig() {
  const arrow = (x, y, up, ghost) =>
    `<path d="M${x} ${up ? y + 26 : y - 26}V${up ? y - 22 : y + 22}m-9 ${up ? 10 : -10} 9 ${up ? -10 : 10} 9 ${up ? 10 : -10}" fill="none" stroke="${ghost ? '#8d8d9a' : up ? '#45a8ff' : '#ffa43a'}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"${ghost ? ' stroke-dasharray="5 6"' : ''}/>`;
  const cnt = ['1', 'y', '2', 'y', '3', 'y', '4', 'y'],
    x = (i) => 150 + i * 66;
  let downs = '',
    ups = '',
    lab = '';
  cnt.forEach((c, i) => {
    lab += `<text x="${x(i)}" y="38" class="${i % 2 ? 'lb' : 'tnum'}" text-anchor="middle">${c}</text>`;
    if (i % 2) ups += arrow(x(i), 80, true);
    else downs += arrow(x(i), 80, false);
  });
  const pat = ['d', '', 'd', 'u', 'g', 'u', 'd', 'u'];
  let p = '',
    gh = '';
  pat.forEach((d, i) => {
    if (d === 'g') gh += arrow(x(i), 190, false, true);
    else if (d) p += arrow(x(i), 190, d === 'u');
  });
  return `<svg viewBox="0 0 720 250" class="figsvg" role="img" aria-label="Rasgueo: abajo en los números, arriba en las y">
    ${lab}<text x="24" y="86" class="lb" text-anchor="start">corcheas</text><text x="24" y="196" class="lb" text-anchor="start">patrón</text>
    <g class="hs" data-h="1">${downs}</g><g class="hs" data-h="2">${ups}</g>
    <g class="hs" data-h="3">${p}</g><g class="hs" data-h="4">${gh}<text x="${x(4)}" y="242" class="lb" text-anchor="middle">fantasma</text></g>
    <path d="M110 135H690" stroke="#33333f" stroke-width="1.5"/>
  </svg>`;
}
const arrowR = (x, y) =>
  `<path d="M${x} ${y}h34m-9-8 9 8-9 8" fill="none" stroke="#e9e6df" stroke-width="2.5" stroke-linecap="round"/>`;
const chordsF = () =>
  `<svg viewBox="0 0 760 270" class="figsvg" role="img" aria-label="Mi mayor, Fa con cejilla y Fa fácil">
    ${chordBox('E', 40, 90, { h: 2 })}${arrowR(180, 150)}${chordBox('F', 240, 90, { h: 1 })}${chordBox('Fs', 430, 90, { h: 3 })}
    <g class="hs" data-h="4" transform="translate(600,70)"><rect x="0" y="40" width="130" height="10" rx="3" fill="#3a2114"/>${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="${8 + i * 23}" x2="${8 + i * 23}" y1="0" y2="130" stroke="#bdbdc8" stroke-width="${1 + (5 - i) * 0.3}"/>`).join('')}<rect x="-4" y="54" width="138" height="20" rx="10" fill="#ff5468"/><text x="65" y="160" class="lb" text-anchor="middle">índice recto,</text><text x="65" y="178" class="lb" text-anchor="middle">pegado al traste</text></g>
    ${badge(4, 730, 50, 700, 110)}
  </svg>`;
const chordsBm = () =>
  `<svg viewBox="0 0 560 270" class="figsvg" role="img" aria-label="La menor y Si menor con cejilla">
    ${chordBox('Am', 70, 90, { h: 1 })}${arrowR(225, 150)}${chordBox('Bm', 320, 90, { h: 2, hx: 3 })}
    ${badge(3, 300, 64, 316, 70)}
  </svg>`;
const chordsMov = () => {
  const xs = [40, 215, 390, 565],
    seq = ['F', 'G3', 'Am5', 'C3'];
  return `<svg viewBox="0 0 740 270" class="figsvg" role="img" aria-label="Formas móviles: Fa, Sol, La menor y Do">${seq.map((c, i) => chordBox(c, xs[i] + 20, 90, { h: i + 1 })).join('')}</svg>`;
};
function strum16Fig() {
  const arrow = (x, y, up) =>
    `<path d="M${x} ${up ? y + 22 : y - 22}V${up ? y - 18 : y + 18}m-7 ${up ? 8 : -8} 7 ${up ? -8 : 8} 7 ${up ? 8 : -8}" fill="none" stroke="${up ? '#45a8ff' : '#ffa43a'}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cnt = ['1', 'e', 'y', 'a', '2', 'e', 'y', 'a', '3', 'e', 'y', 'a', '4', 'e', 'y', 'a'],
    x = (i) => 120 + i * 37;
  let lab = '',
    downs = '',
    ups = '',
    mix = '';
  cnt.forEach((c, i) => {
    lab += `<text x="${x(i)}" y="34" class="${i % 4 ? 'lb' : 'tnum'}" text-anchor="middle">${c}</text>`;
    if (i % 2) ups += arrow(x(i), 80, true);
    else downs += arrow(x(i), 80, false);
  });
  // Segundo compás de la lección: negra, cuatro semicorcheas, negra, cuatro semicorcheas.
  [0, 4, 5, 6, 7, 8, 12, 13, 14, 15].forEach((i) => (mix += arrow(x(i), 190, i % 2 === 1)));
  return `<svg viewBox="0 0 720 240" class="figsvg" role="img" aria-label="Semicorcheas: cuatro golpes por pulso">
    ${lab}<text x="20" y="86" class="lb" text-anchor="start">1 compás</text><text x="20" y="196" class="lb" text-anchor="start">2 compás</text>
    <g class="hs" data-h="1">${downs}</g><g class="hs" data-h="2">${ups}</g><g class="hs" data-h="3">${mix}</g>
    <path d="M100 135H700" stroke="#33333f" stroke-width="1.5"/>
  </svg>`;
}
function pentaMap() {
  const COLS = ['#ff5468', '#ffa43a', '#ffd84a', '#4fd97f', '#45a8ff'],
    fx = (f) => (f === 0 ? 34 : 46 + (f - 0.5) * 42),
    sy = (s) => 40 + (s - 1) * 26;
  let g = '';
  for (let f = 0; f <= 16; f++)
    g += `<line x1="${46 + f * 42}" x2="${46 + f * 42}" y1="${sy(1)}" y2="${sy(6)}" stroke="${f ? '#55556a' : '#efe6d0'}" stroke-width="${f ? 2 : 6}"/>`;
  for (let s = 1; s <= 6; s++)
    g += `<line x1="46" x2="718" y1="${sy(s)}" y2="${sy(s)}" stroke="#d8d8e0" stroke-width="${1 + (s - 1) * 0.3}"/>`;
  [3, 5, 7, 9, 12, 15].forEach(
    (f) => (g += `<text x="${fx(f)}" y="${sy(6) + 34}" class="lb" text-anchor="middle">${f}</text>`)
  );
  // Cada caja: un marco de color con su nombre; las cajas vecinas comparten un traste.
  for (let k = 1; k <= 5; k++) {
    const fs = PENTA_BOXES[k].map(([, f]) => f),
      x0 = fx(Math.min(...fs)) - 15,
      x1 = fx(Math.max(...fs)) + 15,
      lift = k % 2 ? 0 : 6;
    g += `<g class="hs" data-h="${k}"><rect x="${x0}" y="${sy(1) - 17 - lift}" width="${x1 - x0}" height="${sy(6) - sy(1) + 34 + 2 * lift}" rx="12" fill="${COLS[k - 1]}" fill-opacity=".1" stroke="${COLS[k - 1]}" stroke-width="2.5"/><text x="${(x0 + x1) / 2}" y="${sy(1) - 24 - lift}" class="dg" text-anchor="middle" style="font-size:13px;fill:${COLS[k - 1]}">caja ${k}</text></g>`;
  }
  // Las notas, una sola vez; la tónica (La) marcada.
  const seen = new Set();
  for (let k = 1; k <= 5; k++)
    for (const [s, f] of PENTA_BOXES[k]) {
      if (seen.has(s + ':' + f)) continue;
      seen.add(s + ':' + f);
      const root = (BASE_MIDI[s] + f) % 12 === 9;
      g += root
        ? `<circle cx="${fx(f)}" cy="${sy(s)}" r="11" fill="#f2f2f6"/><text x="${fx(f)}" y="${sy(s) + 4}" class="fn" text-anchor="middle" style="font-size:10px">La</text>`
        : `<circle cx="${fx(f)}" cy="${sy(s)}" r="8" fill="#9a9aa8"/>`;
    }
  return `<svg viewBox="0 0 730 250" class="figsvg" role="img" aria-label="Las cinco cajas de la pentatónica de La menor">${g}</svg>`;
}
function intervalosFig() {
  const fx = (f) => 60 + (f - 3.5) * 92,
    sy = (s) => 40 + (6 - s) * 52;
  let g = '';
  for (let f = 3; f <= 9; f++)
    g += `<line x1="${60 + (f - 3) * 92}" x2="${60 + (f - 3) * 92}" y1="${sy(6)}" y2="${sy(4)}" stroke="#55556a" stroke-width="2"/>`;
  [6, 5, 4].forEach(
    (s) =>
      (g += `<line x1="60" x2="612" y1="${sy(s)}" y2="${sy(s)}" stroke="#d8d8e0" stroke-width="2"/><text x="40" y="${sy(s) + 5}" class="lb" text-anchor="end">${s}ª</text>`)
  );
  [4, 5, 7, 8].forEach(
    (f) => (g += `<text x="${fx(f)}" y="${sy(4) + 34}" class="lb" text-anchor="middle">${f}</text>`)
  );
  const dot = (s, f, lab, col, semi) =>
    `<circle cx="${fx(f)}" cy="${sy(s)}" r="17" fill="${col}"/><text x="${fx(f)}" y="${sy(s) + 5}" class="fn" text-anchor="middle">${lab}</text>` +
    (semi
      ? `<text x="${fx(f) + 24}" y="${sy(s) - 14}" class="lb" style="font-size:12px">${semi}</text>`
      : '');
  g += `<g class="hs" data-h="1">${dot(6, 5, 'R', '#e9e6df')}</g>`;
  g += `<g class="hs" data-h="2">${dot(6, 8, 'b3', '#45a8ff', '3 st')}${dot(5, 4, '3', '#ffa43a', '4 st')}</g>`;
  g += `<g class="hs" data-h="3">${dot(5, 5, '4', '#4fd97f', '5 st')}${dot(5, 7, '5', '#ff5468', '7 st')}</g>`;
  g += `<g class="hs" data-h="4">${dot(4, 7, '8', '#b48cff', '12 st')}</g>`;
  return `<svg viewBox="0 0 640 200" class="figsvg" role="img" aria-label="Intervalos desde La en la sexta cuerda">${g}</svg>`;
}
function armoniaFig() {
  const ch = [
      ['I', 'C', 'Do', 'M'],
      ['ii', 'Dm', 'Re m', 'm'],
      ['iii', 'Em', 'Mi m', 'm'],
      ['IV', 'F', 'Fa', 'M'],
      ['V', 'G', 'Sol', 'M'],
      ['vi', 'Am', 'La m', 'm'],
      ['vii°', 'B°', 'Si dis', 'd'],
    ],
    col = { M: '#ffa43a', m: '#45a8ff', d: '#ff5468' },
    hs = { M: 1, m: 2, d: 3 },
    x = (i) => 20 + i * 98;
  const box = (i) => {
    const [deg, sym, name, q] = ch[i];
    return `<rect x="${x(i)}" y="20" width="86" height="104" rx="12" fill="${col[q]}" opacity=".18" stroke="${col[q]}"/><text x="${x(i) + 43}" y="52" class="dg" text-anchor="middle" style="font-size:18px">${deg}</text><text x="${x(i) + 43}" y="84" class="ch" text-anchor="middle">${sym}</text><text x="${x(i) + 43}" y="110" class="lb" text-anchor="middle">${name}</text>`;
  };
  let g = '';
  for (const q of ['M', 'm', 'd'])
    g += `<g class="hs" data-h="${hs[q]}">${ch.map((c, i) => (c[3] === q ? box(i) : '')).join('')}</g>`;
  const prog = [0, 4, 5, 3]
    .map(
      (i, k) =>
        `<text x="${170 + k * 120}" y="186" class="ch" text-anchor="middle">${ch[i][0]}</text>${k < 3 ? arrowR(195 + k * 120, 180) : ''}`
    )
    .join('');
  g += `<g class="hs" data-h="4">${prog}<text x="20" y="186" class="lb" text-anchor="start">I–V–vi–IV</text></g>`;
  return `<svg viewBox="0 0 720 210" class="figsvg" role="img" aria-label="Los siete acordes de Do mayor">${g}</svg>`;
}
const FIGS = {
  parts,
  amp,
  hands,
  tab,
  power,
  blues,
  chordsA,
  chordsB,
  chordsC,
  strum: strumFig,
  chordsF,
  chordsBm,
  chordsMov,
  strum16: strum16Fig,
  pentaMap,
  intervalos: intervalosFig,
  armonia: armoniaFig,
};
const LEGEND = {
  parts: [
    'Cuerpo',
    'Mástil y diapasón',
    'Trastes',
    'Clavijero',
    'Cejuela',
    'Pastillas',
    'Puente',
    'Selector',
    'Perillas',
    'Jack de salida',
    'Palanca de vibrato',
  ],
  amp: ['Entrada', 'Ganancia', 'Ecualizador', 'Volumen', 'Canal'],
  hands: ['Dedos 1 a 4', 'Pulgar', 'Agarre de la púa', 'Punta que asoma'],
  tab: ['Línea = cuerda', 'Número = traste', '0 = al aire', 'Se lee así →', 'Apiladas = juntas'],
  power: ['Fundamental', 'Quinta', 'Forma móvil'],
  blues: ['Compases 1–4', 'Compases 5–8', 'Compases 9–12', 'Turnaround'],
  chordsA: ['Cómo leer el diagrama', 'Mi menor', 'La menor', 'Dedos arqueados'],
  chordsB: ['Do mayor', 'X = no suena', 'Sol mayor', 'O = al aire'],
  chordsC: ['V · Re mayor', 'I · Sol mayor', 'vi · Mi menor', 'IV · Do mayor', 'Orden I–V–vi–IV'],
  strum: ['↓ en los números', '↑ en las «y»', 'Patrón ↓ ↓↑ ↑↓↑', 'Golpe fantasma'],
  chordsF: ['Fa con cejilla', 'La forma de Mi', 'Fa fácil (4 cuerdas)', 'Índice recto'],
  chordsBm: ['La forma de La menor', 'Si menor en el traste 2', 'X = la 6ª no suena'],
  chordsMov: [
    'Forma de Mi, traste 1: Fa',
    'Forma de Mi, traste 3: Sol',
    'Forma de Mi menor, traste 5: La menor',
    'Forma de La, traste 3: Do',
  ],
  strum16: ['↓ en el número y la «y»', '↑ en la «e» y la «a»', 'Negras y semicorcheas'],
  pentaMap: [
    'Caja 1 · traste 5',
    'Caja 2 · traste 7',
    'Caja 3 · traste 9',
    'Caja 4 · traste 12',
    'Caja 5 · traste 2',
  ],
  intervalos: ['Tónica (R)', 'Terceras: menor y mayor', 'Cuarta y quinta', 'Octava'],
  armonia: [
    'Mayores: I, IV, V',
    'Menores: ii, iii, vi',
    'Disminuido: vii°',
    'Progresión I–V–vi–IV',
  ],
};
export { L as LESSONS, LEVELS, FIGS, LEGEND };
