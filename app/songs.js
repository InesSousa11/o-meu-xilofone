// ---------------------------------------------------------------
//  THE SONGS
//
//  Each song has parts, and each part has lines.
//  A line is a list of notes separated by " | ".
//  Each note is:   NOTE[:BEATS] SYLLABLE
//
//    NOTE      C D E F G A B C'      (Dó Ré Mi Fá Sol Lá Si Dó agudo)
//    BEATS     how long it lasts when listening (1 if left out)
//    SYLLABLE  what mum sings. A "-" at the end means the word continues.
//              Leave it out and the app shows the name of the note instead.
//
//  Only notes that exist on the 8-bar xylophone can be used.
//  Run  node tests/check-songs.mjs  after changing anything here.
// ---------------------------------------------------------------

// The groups on the home screen. 'mine' holds the songs made in the app.
export const THEMES = [
  { id: 'kids', name: 'Crianças', art: 'duck' },
  { id: 'xmas', name: 'Natal', art: 'tree' },
  { id: 'famous', name: 'Famosas', art: 'trumpet' },
  { id: 'mine', name: 'As minhas', art: 'heart' },
];

export const NOTE_NAMES = {
  C: 'Dó', D: 'Ré', E: 'Mi', F: 'Fá', G: 'Sol', A: 'Lá', B: 'Si', "C'": 'Dó',
};

const SOURCE = [
  {
    // Only three bars: the easiest one to start with.
    id: 'pao',
    theme: 'kids',
    title: 'Pão, Pão, Pão',
    art: 'bread',
    bpm: 96,
    parts: [
      ['E:2 Pão, | D:2 pão, | C:4 pão', 'E:2 pão, | D:2 pão, | C:4 pão'],
      [
        'C quen- | C te, | C quen- | C te, | D fo- | D fo, | D fo- | D fo',
        'E:2 pão, | D:2 pão, | C:4 pão',
      ],
    ],
  },
  {
    id: 'patinhos',
    theme: 'kids',
    title: 'Todos os Patinhos',
    art: 'duck',
    bpm: 104,
    parts: [
      [
        'C To- | D dos | E os | F pa- | G:2 ti- | G:2 nhos',
        'A sa- | A bem | A bem | A na- | G:4 dar',
      ],
      [
        'A sa- | A bem | A bem | A na- | G:4 dar',
        "F ca- | F be- | F ça | F p'ra | E:2 bai- | E:2 xo",
        "D ra- | D bi- | D nho | D p'ró | C:4 ar",
      ],
    ],
  },
  {
    id: 'balao',
    theme: 'kids',
    title: 'O Balão do João',
    art: 'balloon',
    bpm: 108,
    parts: [
      [
        'G O | E ba- | E:2 lão | F do | D Jo- | D:2 ão',
        'C so- | D be, | E so- | F be | G pe- | G lo | G:2 ar',
      ],
      [
        "G 'stá | E fe- | E:2 liz | F o | D pe- | D:2 tiz",
        'C a | E can- | G ta- | G ro- | C:4 lar',
      ],
      [
        'D Mas | D o | D ven- | D to | D a | E so- | F:2 prar',
        'E le- | E va o | E ba- | E lão | E pe- | F lo | G:2 ar',
        'G fi- | E ca en- | E:2 tão | F a | D cho- | D:2 rar',
        'C o | E pe- | G tiz | G Jo- | C:4 ão',
      ],
    ],
  },
  {
    id: 'estrelinha',
    theme: 'kids',
    title: 'Brilha, Brilha, Lá no Céu',
    art: 'star',
    bpm: 96,
    parts: [
      [
        'C Bri- | C lha, | G bri- | G lha, | A lá | A no | G:2 céu',
        'F a es- | F tre- | E li- | E nha | D que | D nas- | C:2 ceu',
      ],
      [
        'G Lo- | G go ou- | F tra | F sur- | E ge ao | E la- | D:2 do',
        'G fi- | G ca o | F céu i- | F lu- | E mi- | E na- | D:2 do',
      ],
      [
        'C Bri- | C lha, | G bri- | G lha, | A lá | A no | G:2 céu',
        'F a es- | F tre- | E li- | E nha | D que | D nas- | C:2 ceu',
      ],
    ],
  },
  {
    // Played starting on Fá, so that every note fits the 8 bars.
    id: 'quinta',
    theme: 'kids',
    title: 'Na Quinta do Tio Manel',
    art: 'cow',
    bpm: 116,
    parts: [
      [
        'F Na | F quin- | F ta | C do | D tio | D Ma- | C:2 nel',
        'A i- | A a- | G i- | G a- | F:4 ô',
      ],
      [
        'F há | F va- | F qui- | C nhas | D a | D gra- | C:2 nel',
        'A i- | A a- | G i- | G a- | F:4 ô',
      ],
      [
        "C É | C mu | F mu | F p'ra a- | F:2 qui",
        "C é | C mu | F mu | F p'ra a- | F:2 li",
        'F na | F quin- | F ta | C do | D tio | D Ma- | C:2 nel',
        'A i- | A a- | G i- | G a- | F:4 ô',
      ],
    ],
  },
  {
    id: 'viola',
    theme: 'kids',
    title: 'Eu Perdi o Dó da Minha Viola',
    art: 'guitar',
    bpm: 112,
    parts: [
      [
        'C Dó | D ré | E mi | F fá | F:2 fá | F:2 fá',
        'C dó | D ré | C dó | D ré | D:2 ré | D:2 ré',
      ],
      [
        'C dó | G sol | F fá | E mi | E:2 mi | E:2 mi',
        'C dó | D ré | E mi | F fá | F:2 fá | F:2 fá',
      ],
    ],
  },
  {
    id: 'sino',
    theme: 'xmas',
    title: 'Toca o Sino',
    art: 'bell',
    bpm: 126,
    parts: [
      [
        'E To- | E ca o | E si- | E no | E pe- | E que- | E ni- | E no',
        'E si- | G no | C:1.5 de | D:0.5 Be- | E:4 lém',
      ],
      [
        'F já | F nas- | F ceu | F o | F Deus | E Me- | E ni- | E no',
        'G pa- | G ra o | F nos- | D so | C:4 bem',
      ],
    ],
  },
  {
    // Starts on Fá, so that every note fits the 8 bars.
    id: 'autocarro',
    theme: 'kids',
    title: 'As Rodas do Autocarro',
    art: 'bus',
    bpm: 132,
    parts: [
      [
        "C As | F ro- | F:0.5 das | F:0.5 do au- | F to- | A car- | C' ro | A gi- | F:2 ram",
        "G sem | E pa- | C:2 rar, | C' sem | A pa- | F:2 rar",
      ],
      [
        "C As | F ro- | F:0.5 das | F:0.5 do au- | F to- | A car- | C' ro | A gi- | F:2 ram",
        'G:2 to- | C do o | C di- | F:4 a',
      ],
    ],
  },
  {
    // The low Sol of "din, din, don" is played on the Sol she has.
    id: 'jacques',
    theme: 'kids',
    title: 'Frère Jacques',
    art: 'sun',
    bpm: 112,
    parts: [
      [
        'C Frè- | D re | E Jac- | C ques, | C Frè- | D re | E Jac- | C ques',
        'E dor- | F mez- | G:2 vous? | E dor- | F mez- | G:2 vous?',
      ],
      [
        'G:0.5 Son- | A:0.5 nez | G:0.5 les | F:0.5 ma- | E ti- | C nes',
        'G:0.5 son- | A:0.5 nez | G:0.5 les | F:0.5 ma- | E ti- | C nes',
        'C Din, | G din, | C:2 don, | C din, | G din, | C:2 don',
      ],
    ],
  },
  {
    id: 'barco',
    theme: 'kids',
    title: 'Rema, Rema',
    art: 'boat',
    bpm: 126,
    parts: [
      [
        'C:1.5 Re- | C:1.5 ma, | C re- | D:0.5 ma, | E:1.5 vai',
        'E de- | D:0.5 va- | E gar | F:0.5 no | G:3 rio',
      ],
      [
        "C':0.5 trá | C':0.5 lá | C':0.5 lá, | G:0.5 trá | G:0.5 lá | G:0.5 lá",
        'E:0.5 trá | E:0.5 lá | E:0.5 lá, | C:0.5 trá | C:0.5 lá | C:0.5 lá',
        'G va- | F:0.5 mos | E pas- | D:0.5 se- | C:3 ar',
      ],
    ],
  },
  {
    // London Bridge. The words here are our own.
    id: 'ponte',
    theme: 'kids',
    title: 'A Ponte de Londres',
    art: 'bridge',
    bpm: 116,
    parts: [
      [
        'G:1.5 Vai | A:0.5 ca- | G ir | F a | E pon- | F te, | G:2 vai',
        'D vai | E ca- | F:2 ir, | E vai | F ca- | G:2 ir',
      ],
      [
        'G:1.5 Vai | A:0.5 ca- | G ir | F a | E pon- | F te, | G:2 vai,',
        'D:2 mi- | G:2 nha | E da- | C:3 ma',
      ],
    ],
  },

  // ---------- Christmas ----------
  {
    id: 'painatal',
    theme: 'xmas',
    title: 'Pai Natal, Vem Cá',
    art: 'santa',
    bpm: 116,
    parts: [
      [
        'A Pai | A Na- | A tal, | A vem | G cá, | G vem | G:2 já',
        'F traz | F pren- | F di- | F nhas, | A:4 sim?',
      ],
      [
        'D Pas- | D sa | D pe- | D la | C cha- | C mi- | F:2 né,',
        'G vem | F a- | G té | A a | F:4 mim',
      ],
    ],
  },
  {
    id: 'vinde',
    theme: 'xmas',
    title: 'Ó Vinde, Meninos',
    art: 'sheep',
    bpm: 92,
    parts: [
      ['G:0.5 Ó | G vin- | E:0.5 de, | G:0.5 me- | G ni- | E:0.5 nos, | G:0.5 ó | F vin- | D:0.5 de a | F:0.5 Be- | E:1.5 lém'],
      ['G:0.5 a | G ver | E:0.5 o | G:0.5 Me- | G ni- | E:0.5 no | G:0.5 que a | F to- | D:0.5 dos | F:0.5 quer | E:1.5 bem'],
      [
        'E:0.5 Na | D pa- | D:0.5 lha | D:0.5 dei- | F ta- | F:0.5 do | F:0.5 num | E so- | E:0.5 no | E:0.5 fe- | A:1.5 liz,',
        "A:0.5 e | G en- | G:0.5 tre as | G:0.5 es- | C' tre- | G:0.5 las | E:0.5 o | G mun- | F:0.5 do | D:0.5 sor- | C:1.5 ri",
      ],
    ],
  },
  {
    // "Joy to the World": it starts by going down all eight bars.
    id: 'cantai',
    theme: 'xmas',
    title: 'Cantai que o Salvador Chegou',
    art: 'angel',
    bpm: 120,
    parts: [
      [
        "C':2 Can- | B:1.5 tai | A:0.5 que o | G:3 Sal- | F va- | E:2 dor | D:2 che- | C:3 gou,",
        "G a- | A:3 co- | A lha a | B:3 ter- | B ra o | C':3 Rei",
      ],
      [
        "C' Gló- | C' ria, | B gló- | A ria, | G gló- | G:1.5 ria, | F:0.5 gló- | E ria",
        "C' gló- | C' ria, | B gló- | A ria, | G gló- | G:1.5 ria, | F:0.5 gló- | E:2 ria",
        "C':2 can- | B:1.5 tai | A:0.5 que o | G:3 Sal- | F va- | E:2 dor | D:2 che- | C:4 gou",
      ],
    ],
  },
  {
    id: 'primeiro',
    theme: 'xmas',
    title: 'O Primeiro Natal',
    art: 'tree',
    bpm: 100,
    parts: [
      ['E:0.5 | D:0.5 | C:1.5 | D:0.5 | E:0.5 | F:0.5 | G:2', "A:0.5 | B:0.5 | C' | B | A | G:2"],
      ["A:0.5 | B:0.5 | C' | B | A | G", "A | B | C' | G | F | E:2"],
      [
        'E:0.5 | D:0.5 | C:1.5 | D:0.5 | E:0.5 | F:0.5 | G:2',
        "C':0.5 | B:0.5 | A:2 | A | G:3",
        "C' | B | A | G | A | B",
        "C' | G | F | E:3",
      ],
    ],
  },

  // ---------- Famous tunes ----------
  // Only tunes that are old enough, or traditional, so nobody owns them.
  {
    // The old summer camp song. The words here are our own.
    id: 'tubarao',
    theme: 'famous',
    title: 'Bebé Tubarão',
    art: 'shark',
    bpm: 100,
    parts: [
      [
        'C Be- | D bé | F:0.5 tu- | F:0.5 ba- | F rão, | F:0.5 tu | F:0.5 ru | F:0.5 tu | F:1.5 ru',
        'C be- | D bé | F:0.5 tu- | F:0.5 ba- | F rão, | F:0.5 tu | F:0.5 ru | F:0.5 tu | F:1.5 ru',
      ],
      [
        'C be- | D bé | F:0.5 tu- | F:0.5 ba- | F rão, | F:0.5 tu | F:0.5 ru | F:0.5 tu | F:1.5 ru',
        'F be- | F bé | F:0.5 tu- | F:0.5 ba- | E:3 rão!',
      ],
    ],
  },
  {
    // Our xylophone has no B flat, so the last line starts on the high C instead.
    // The tune is free to use. The Portuguese words may not be, so they are left out.
    id: 'parabens',
    theme: 'famous',
    title: 'Parabéns a Você',
    art: 'cake',
    bpm: 180,
    parts: [
      ['C:1.3 | C:0.7 | D:2 | C:2 | F:2 | E:4', 'C:1.3 | C:0.7 | D:2 | C:2 | G:2 | F:2 | F:2'],
      ["C:1.3 | C:0.7 | C':2 | A:2 | F:2 | E:2 | D:3", "C':1.3 | C':0.7 | A:2 | F:2 | G:2 | F:2 | F:4"],
    ],
  },
  {
    id: 'hino',
    theme: 'famous',
    title: 'Hino da Alegria',
    art: 'rainbow',
    bpm: 112,
    parts: [
      ['E | E | F | G | G | F | E | D', 'C | C | D | E | E:1.5 | D:0.5 | D:2'],
      ['E | E | F | G | G | F | E | D', 'C | C | D | E | D:1.5 | C:0.5 | C:2'],
    ],
  },
  {
    // Offenbach
    id: 'cancan',
    theme: 'famous',
    title: 'Can-Can',
    art: 'hat',
    bpm: 132,
    parts: [
      ['C:2 | D | F | E | D | G:2 | G:2', 'G | A | E | F | D:2 | D:2'],
      ['D | F | E | D', "C | C' | B | A | G | F | E | D | C:3"],
    ],
  },
  {
    // Vivaldi
    id: 'primavera',
    theme: 'famous',
    title: 'A Primavera',
    art: 'flower',
    bpm: 100,
    parts: [
      ['C | E | E | E | D:0.5 | C:0.5 | G:3', 'G:0.5 | F:0.5 | E | E | E | D:0.5 | C:0.5 | G:3'],
      ['G:0.5 | F:0.5 | E | F:0.5 | G:0.5 | F | E | D:2', 'G:0.5 | F:0.5 | E | F:0.5 | G:0.5 | F | E | D | C:3'],
    ],
  },
  {
    id: 'susanna',
    theme: 'famous',
    title: 'Oh! Susanna',
    art: 'banjo',
    bpm: 120,
    parts: [
      ['C:0.5 | D:0.5 | E | G | G:1.5 | A:0.5 | G | E | C:1.5 | D:0.5', 'E | E | D | C | D:3'],
      ['C:0.5 | D:0.5 | E | G | G:1.5 | A:0.5 | G | E | C:1.5 | D:0.5', 'E | E | D | D | C:3'],
      [
        'F:2 | F:2 | A | A:2 | A', 'G | G | E | C | D:3',
        'C:0.5 | D:0.5 | E | G | G:1.5 | A:0.5 | G | E | C:1.5 | D:0.5', 'E | E | D | D | C:4',
      ],
    ],
  },
  {
    id: 'santos',
    theme: 'famous',
    title: 'When the Saints',
    art: 'trumpet',
    bpm: 168,
    parts: [
      ['C | E | F | G:5', 'C | E | F | G:5'],
      [
        'C | E | F | G:2 | E:2 | C:2 | E:2 | D:5',
        'E | E | D | C:3 | C | E:2 | G:2 | G | F:5',
        'E | F | G:2 | E:2 | C:2 | D:2 | C:4',
      ],
    ],
  },
  {
    // "Morning Mood", by Grieg: the sunrise music of so many cartoons.
    id: 'manha',
    theme: 'famous',
    title: 'Manhã',
    art: 'bird',
    bpm: 112,
    parts: [
      ['G | E | D | C | D | E', 'G | E | D | C | D:0.5 | E:0.5 | D | E'],
      ['G | E | G | A | E | A', 'G | E | D | C:4'],
    ],
  },
  {
    // A Russian folk song, known everywhere from a game with falling blocks.
    id: 'korobeiniki',
    theme: 'famous',
    title: 'Korobeiniki',
    art: 'blocks',
    bpm: 132,
    parts: [
      ['A:2 | E | F | G:2 | F | E', 'D:2 | D | F | A:2 | G | F'],
      ['E:3 | F | G:2 | A:2', 'F:2 | D:2 | D:4'],
    ],
  },
  {
    // Dvořák
    id: 'largo',
    theme: 'famous',
    title: 'Largo do Novo Mundo',
    art: 'mountain',
    bpm: 72,
    parts: [
      ['E:1.5 | G:0.5 | G:2 | E:1.5 | D:0.5 | C:2', 'D | E | G:1.5 | E:0.5 | D:4'],
      ['E:1.5 | G:0.5 | G:2 | E:1.5 | D:0.5 | C:2', 'D | E | D:1.5 | C:0.5 | C:4'],
    ],
  },
  {
    id: 'embalar',
    theme: 'famous',
    title: 'Canção de Embalar',
    art: 'moon',
    bpm: 80,
    parts: [
      ['E:0.5 | E:0.5 | G:1.5 | E:0.5 | E | G:2', "E:0.5 | G:0.5 | C' | B:1.5 | A:0.5 | A | G"],
      ['D:0.5 | E:0.5 | F | D | D:0.5 | E:0.5 | F:2', "D:0.5 | F:0.5 | B:0.5 | A:0.5 | G | B | C':2"],
      [
        "C:0.5 | C:0.5 | C':2 | A:0.5 | F:0.5 | G:2",
        'E:0.5 | C:0.5 | F | G | A | G:2',
        "C:0.5 | C:0.5 | C':2 | A:0.5 | F:0.5 | G:2",
        'E:0.5 | C:0.5 | F | E | D | C:3',
      ],
    ],
  },
];

export function parseLine(text) {
  return text.split('|').map((chunk) => {
    const match = chunk.trim().match(/^([A-G]'?)(?::([\d.]+))?(?:\s+(.+))?$/);
    if (!match) throw new Error(`Cannot read this note: "${chunk.trim()}"`);
    const [, note, beats, raw = NOTE_NAMES[note]] = match;
    const joins = raw.endsWith('-');
    return {
      note,
      beats: beats ? Number(beats) : 1,
      text: joins ? raw.slice(0, -1) : raw,
      joins,
    };
  });
}

export const SONGS = SOURCE.map((song) => ({
  ...song,
  parts: song.parts.map((lines) => lines.map(parseLine)),
}));
