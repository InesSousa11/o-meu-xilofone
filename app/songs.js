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
//
//  Only notes that exist on the 8-bar xylophone can be used.
//  Run  node tests/check-songs.mjs  after changing anything here.
// ---------------------------------------------------------------

const SOURCE = [
  {
    id: 'patinhos',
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
];

export function parseLine(text) {
  return text.split('|').map((chunk) => {
    const match = chunk.trim().match(/^([A-G]'?)(?::([\d.]+))?\s+(.+)$/);
    if (!match) throw new Error(`Cannot read this note: "${chunk.trim()}"`);
    const [, note, beats, raw] = match;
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
