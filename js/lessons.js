/* PúaLibre · contenido de las lecciones
   Cada lección: título, nivel, tipo (teoria | ejercicio), duración, objetivo,
   pasos narrados (texto + qué resaltar) y, si es ejercicio, notas [pulso, cuerda, traste, opciones].
   Resaltados: s = cuerdas, p = posiciones [cuerda, traste], fig = puntos de la figura. */
const L = {};
const add = (id, o) => {
  o.id = id;
  L[id] = o;
};

/* ---------- Nivel 0 · Preparación ---------- */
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

/* ---------- Nivel 1 · Bases ---------- */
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

/* ---------- Nivel 2 · Acordes abiertos ---------- */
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
const NAME = { Em: 'Mi menor', Am: 'La menor', C: 'Do mayor', G: 'Sol mayor', D: 'Re mayor' };
/** Arpegio: una nota por pulso, con el resto del acorde pisado a la vista. */
const arp = (b0, ch, strings, step = 1) =>
  strings.map((s, k) => {
    const f = CHORDS[ch].pos.find(([q]) => q === s)[1];
    const hold = CHORDS[ch].pos.filter(([q, g]) => q !== s && g > 0);
    return [b0 + k * step, s, f, { hold, chord: ch }];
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
      'El truco para cambiar rápido es buscar dedos que se quedan o se deslizan. De Sol a Mi menor, por ejemplo, el dedo dos solo baja una cuerda.',
      { fig: [2, 3] },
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

/* ---------- Nivel 3 · Ritmo y rasgueo ---------- */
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

/* ---------- Nivel 4 · Acordes de rock ---------- */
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

/* ---------- Nivel 5 · Técnica ---------- */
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

/* ---------- Nivel 6 · Teoría aplicada ---------- */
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

/* ---------- Nivel 7 · Improvisación y solos ---------- */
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

/* ---------- Nivel 8 · Avanzado ---------- */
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
    ids: ['pulso', 'patron', 'cambios-ritmo'],
  },
  {
    t: 'Acordes de rock',
    sub: 'Power chords y palm muting',
    c: ['#8b6dff', '#4527ff'],
    ids: ['power', 'palm', 'cambios'],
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
    ids: ['notas', 'penta', 'mayor'],
  },
  {
    t: 'Improvisación y solos',
    sub: 'Blues, licks, frases y bases',
    c: ['#3ddc84', '#0b8a6a'],
    ids: ['blues', 'licks', 'frases', 'jam'],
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
    sx = (s) => ox + (6 - s) * 24,
    fy = (f) => oy + (f - 0.5) * 32;
  let g = `<text x="${ox + 60}" y="${oy - 40}" class="ch" text-anchor="middle">${ch}</text><text x="${ox + 60}" y="${oy + 152}" class="lb" text-anchor="middle">${NAME[ch]}</text>`;
  g += `<rect x="${ox - 3}" y="${oy - 6}" width="126" height="7" rx="2" fill="#efe6d0"/>`;
  for (let f = 1; f <= 4; f++)
    g += `<line x1="${ox}" x2="${ox + 120}" y1="${oy + f * 32}" y2="${oy + f * 32}" stroke="#8d8d9a" stroke-width="2"/>`;
  for (let s = 1; s <= 6; s++)
    g += `<line x1="${sx(s)}" x2="${sx(s)}" y1="${oy}" y2="${oy + 128}" stroke="#e6e6e6" stroke-width="${1 + (s - 1) * 0.35}"/>`;
  let open = '',
    mute = '',
    dots = '';
  for (let s = 1; s <= 6; s++) {
    const p = pos.find(([q]) => q === s);
    if (!p)
      mute += `<path d="M${sx(s) - 6} ${oy - 26}l12 12M${sx(s) + 6} ${oy - 26}l-12 12" stroke="#ff5468" stroke-width="2.5"/>`;
    else if (p[1] === 0)
      open += `<circle cx="${sx(s)}" cy="${oy - 20}" r="6.5" fill="none" stroke="#e6e6e6" stroke-width="2"/>`;
    else {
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
const FIGS = { parts, amp, hands, tab, power, blues, chordsA, chordsB, chordsC, strum: strumFig };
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
};
export { L as LESSONS, LEVELS, FIGS, LEGEND };
