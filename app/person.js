// The character people make for themselves: a head and shoulders, in the same
// paper cut-out style as the animals.

const INK = '#3B2A22';

// Every choice, in the order shown on the screen. A person is one index of each.
export const CHOICES = {
  skin: { title: 'Pele', colors: ['#FFE3D0', '#FBD0AE', '#F2B98F', '#DDA078', '#C68459', '#A5663F', '#7F4A2C', '#5A3420'] },
  hair: { title: 'Cabelo', items: ['Sem cabelo', 'Tufo', 'Curto', 'Ao lado', 'Espetado', 'Caracóis', 'Franja', 'Comprido', 'Ondulado', 'Totós', 'Tranças', 'Carrapito', 'Rabo de cavalo', 'Afro', 'Franja de lado'] },
  tone: { title: 'Cor do cabelo', colors: ['#2B2220', '#4B2E20', '#7A4B2C', '#A9713F', '#DBA545', '#F3D582', '#C9562B', '#A9ACB5', '#EDEDF0', '#F07BAE', '#4B8FE0', '#8E62CC', '#63432E'] },
  eyes: { title: 'Olhos', colors: ['#3A2418', '#7A4B26', '#A98237', '#4E9A57', '#4A90D9', '#8494A6'] },
  mouth: { title: 'Boca', items: ['Riso', 'Sorriso', 'Boquinha', 'Dentinhos'] },
  clothes: { title: 'Roupa', items: ['Camisola', 'Riscas', 'Bolinhas', 'Capuz', 'Jardineiras', 'Camisa', 'Vestido', 'Gola de folhos'] },
  dye: { title: 'Cor da roupa', colors: ['#E5383B', '#F78321', '#FFCE1F', '#55BF66', '#12908E', '#4CC3EE', '#2456B8', '#8A5FC6', '#F277A8', '#FFFDF8', '#5A5F6B', '#2B3A5E'] },
  glasses: { title: 'Óculos', items: ['Sem óculos', 'Redondos', 'Quadrados', 'De sol'] },
  extra: { title: 'Mais', items: ['Nada', 'Laço', 'Flor', 'Gorro', 'Coroa', 'Chupeta', 'Sardas', 'Clipe da chupeta'] },
  back: { title: 'Fundo', colors: ['#FFD9E2', '#FBDCC0', '#FFE7A6', '#D3EBC8', '#C9E9E4', '#CDE9F5', '#D6DEF8', '#E6DAF6'] },
};
export const FIRST_PERSON = { skin: 1, hair: 1, tone: 2, eyes: 1, mouth: 0, clothes: 0, dye: 5, glasses: 0, extra: 0, back: 0 };
// A ready-made character, only shown when the app was made for someone.
export const READY_PERSON = { skin: 0, hair: 14, tone: 12, eyes: 0, mouth: 3, clothes: 7, dye: 11, glasses: 0, extra: 7, back: 0 };

// Saved characters are lists of positions, so new choices may only be added at the
// end. One saved before a kind of choice existed gets the first option of it.
const count = (key) => (CHOICES[key].items ?? CHOICES[key].colors).length;
export function savedPerson(saved) {
  const { age, ...p } = { ...FIRST_PERSON, ...saved };
  // Until version 7 there were ages, and a beard (7) and a moustache (8) before the clip (9).
  if (age !== undefined) p.extra = { 7: 0, 8: 0, 9: 7 }[p.extra] ?? p.extra;
  return saved && Object.keys(CHOICES).every((k) => Number.isInteger(p[k]) && p[k] >= 0 && p[k] < count(k)) ? p : null;
}

const mix = (color, other, t) => {
  const part = (c, i) => parseInt(c.slice(i, i + 2), 16);
  return `#${[1, 3, 5].map((i) => Math.round(part(color, i) + (part(other, i) - part(color, i)) * t).toString(16).padStart(2, '0')).join('')}`;
};
const line = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dots = (list, color) => `<g fill="${color}">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

// The face is drawn larger, in units of its own, and placed on the head with this.
const FACE = 'translate(0 1.4) scale(.444 .494)';
// Light from one side: the same shapes again, filled with a soft gradient that
// is on the page once (LIGHT).
const lit = (shapes) => shapes + shapes.replace(/fill="#[^"]*"/g, 'fill="url(#light)"').replace(/<path d="[^"]*" fill="none"[^>]*>/g, '');
export const LIGHT = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="light"><stop stop-color="#C02C7E" stop-opacity=".27"/><stop offset=".5" stop-color="#F0603C" stop-opacity=".03"/><stop offset="1" stop-color="#FFE9A8" stop-opacity=".16"/></linearGradient><radialGradient id="cheek"><stop stop-color="#F2557A" stop-opacity=".62"/><stop offset="1" stop-color="#F2557A" stop-opacity="0"/></radialGradient></defs></svg>';

// Hair is drawn around a head of 88 x 92 with its centre at 0,0: first what lies
// behind the head, then what lies on top of it.
const CENTRE = 'M-46 4C-50-38-26-57 0-57S50-38 46 4C43-14 26-32 0-40-26-32-43-14-46 4Z';
const SWEPT = 'M-46 2C-50-40-25-57 2-57S50-40 46 2C42-16 32-28 14-36-2-20-30-12-46 2Z';
const HAIR = [
  () => ['', ''],
  (c, d) => ['', `<path d="M-9-45C-20-58-10-72 4-67-3-61 0-55 8-60 20-66 26-50 12-44Z" fill="${c}"/>${line('M-2-50Q2-56 8-54', d, 2.5)}`],
  (c) => ['', `<path d="M-46 0C-51-40-27-58 0-58S51-40 46 0C44-12 38-24 28-30 10-24-16-24-32-30-40-22-44-12-46 0Z" fill="${c}"/>`],
  (c, d) => ['', `<path d="M-47 2C-54-40-32-64 4-61 36-60 52-36 46 2 43-14 38-24 28-31 6-26-14-30-28-38-34-24-44-14-47 2Z" fill="${c}"/>${line('M-26-41Q-2-32 26-35', d, 3)}`],
  (c) => ['', `<path d="M-47 0-54-26-40-28-44-52-24-46-18-70 0-54 18-70 24-46 44-52 40-28 54-26 47 0C42-16 32-26 18-24L8-34-2-22-14-34-24-22C-36-22-43-14-47 0Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`],
  (c, d) => [dots([[-46, -8, 16], [46, -8, 16], [-48, 14, 13], [48, 14, 13]], d), dots([[-40, -28, 16], [-24, -44, 18], [0, -50, 19], [24, -44, 18], [40, -28, 16], [-12, -34, 13], [12, -34, 13], [-28, -26, 11], [28, -26, 11]], c)],
  (c, d) => [`<path d="M-53 34C-60-30-42-62 0-62S60-30 53 34C52 48 40 48 34 40H-34C-40 48-52 48-53 34Z" fill="${d}"/>`, `<path d="M-46 2C-49-40-25-57 0-57S49-40 46 2C44-6 40-10 36-12 14-17-14-17-36-12-40-10-44-6-46 2Z" fill="${c}"/>`],
  (c, d) => [`<path d="M-54 92C-66 36-60-62 0-62S66 36 54 92C42 100 30 92 28 74H-28C-30 92-42 100-54 92Z" fill="${d}"/>`, `<path d="${SWEPT}" fill="${c}"/>`],
  (c, d) => [`<path d="M-44 96C-62 92-54 78-60 68-70 54-54 46-58 32-68 14-62-62 0-62S68 14 58 32C54 46 70 54 60 68 54 78 62 92 44 96 30 98 28 86 28 74H-28C-28 86-30 98-44 96Z" fill="${d}"/>`, `<path d="${CENTRE}" fill="${c}"/>`],
  (c, d, tie) => [`<path d="M-44-22C-78-34-88 4-74 30-66 40-54 28-52 8ZM44-22C78-34 88 4 74 30 66 40 54 28 52 8Z" fill="${d}"/>`, `<path d="${CENTRE}" fill="${c}"/>${dots([[-48, -12, 6.500], [48, -12, 6.500]], tie)}`],
  (c, d, tie) => [`${dots([[-50, 18, 12], [-53, 36, 11.500], [-54, 54, 11], [-54, 71, 10], [50, 18, 12], [53, 36, 11.500], [54, 54, 11], [54, 71, 10]], d)}${dots([[-54, 83, 6], [54, 83, 6]], tie)}${dots([[-54, 92, 6], [54, 92, 6]], d)}`, `<path d="${CENTRE}" fill="${c}"/>`],
  (c, d) => [`<circle cx="0" cy="-66" r="20" fill="${d}"/>`, `<path d="M-46 2C-50-40-26-57 0-57S50-40 46 2C42-20 24-34 0-34S-42-20-46 2Z" fill="${c}"/>${line('M-10-72Q0-80 10-72', c, 4)}`],
  (c, d, tie) => [`<path d="M26-52C62-74 88-40 80 4 76 34 62 46 52 42 62 18 56-14 34-32Z" fill="${d}"/><circle cx="37" cy="-45" r="8" fill="${tie}"/>`, `<path d="${SWEPT}" fill="${c}"/>`],
  (c, d) => [`${dots([[0, -21, 56], [-43, -4, 25], [43, -4, 25], [-33, -44, 24], [33, -44, 24]], c)}`, `<path d="M-45-2C-48-34-28-46 0-46S48-34 45-2C40-20 28-30 0-30S-40-20-45-2Z" fill="${c}"/>${line('M-30-30Q0-42 30-30', d, 2.5)}`],
  (c, d) => [`<path transform="${FACE}" d="M0-114C72-116 118-72 120-6 122 30 132 54 114 82 98 100 74 96 56 82L-56 82C-76 102-104 98-118 78-132 52-122 28-120-6-118-72-72-116 0-114Z" fill="${d}"/>`, `<g transform="${FACE}"><path d="M22-104C18-124-2-138-30-134-14-128-8-118-8-102ZM40-102C42-116 32-126 20-128 28-120 28-112 24-100Z" fill="${c}"/><path d="M-24-111C50-124 114-80 117-8 118 14 124 34 134 48 122 56 110 54 102 44 104 20 98-6 84-24 74-40 64-52 54-60 36-40 6-28-26-24-56-20-78-6-88 14-92 32-94 44-104 58-116 60-128 54-134 44-122 32-118 10-117-8-112-70-76-104-24-111Z" fill="${c}"/>${line('M-10-98C-34-84-52-66-60-44M14-100C2-80-12-62-30-50M70-78C92-58 102-34 106-8M-98-40C-104-22-106-4-104 14', mix(c, '#FFE2B0', 0.34), 4.5)}</g>`],
];

function clothing(kind, color, skin, body) {
  const deep = mix(color, '#2A1A20', 0.2), pale = mix(color, '#FFFFFF', 0.62), white = color === '#FFFDF8';
  const accent = white ? '#4CC3EE' : '#FFFDF8';
  const { top, wide } = body, l = 100 - wide, r = 100 + wide;
  const shape = `M${l} 204C${l} ${top + 26} ${l + 22} ${top + 4} 100 ${top}S${r} ${top + 26} ${r} 204Z`;
  // The neck runs from under the head into the neckline: w wide and h deep there.
  const neck = (w, h) => {
    const n = body.neck, from = body.cy + 18;
    return `<path d="M${100 - n} ${from}V${top - 9}C${100 - n} ${top - 3} ${100 - n - 2} ${top} ${100 - w} ${top + 2}Q${100 - w * 0.62} ${top + h} 100 ${top + h}T${100 + w} ${top + 2}C${100 + n + 2} ${top} ${100 + n} ${top - 3} ${100 + n} ${top - 9}V${from}Z" fill="${skin}"/>`;
  };
  const base = lit(`<path d="${shape}" fill="${color}"/>`);
  const clip = `<clipPath id="body-${top}-${wide}"><path d="${shape}"/></clipPath>`, inside = (d) => `${clip}<g clip-path="url(#body-${top}-${wide})">${d}</g>`;
  return [
    () => `${base}${line(`M${100 - wide * 0.4} ${top + 3}Q${100 - wide * 0.25} ${top + 13} 100 ${top + 13}T${100 + wide * 0.4} ${top + 3}`, deep, 6)}${neck(wide * 0.4, 11)}`,
    () => `${base}${inside([18, 36, 54].map((y) => `<rect x="0" y="${top + y}" width="200" height="9" fill="${accent}"/>`).join(''))}${neck(wide * 0.4, 12)}`,
    () => `${base}${inside(dots([[70, top + 24, 5], [130, top + 24, 5], [100, top + 32, 5], [56, top + 42, 5], [84, top + 48, 5], [116, top + 48, 5], [144, top + 42, 5]], accent))}${neck(wide * 0.4, 12)}`,
    () => `<path d="M62 ${top + 14}C58 ${top - 16} 142 ${top - 16} 138 ${top + 14} 122 ${top + 26} 78 ${top + 26} 62 ${top + 14}Z" fill="${deep}"/>${base}<path d="M68 ${top + 6}Q100 ${top + 32} 132 ${top + 6}" fill="none" stroke="${deep}" stroke-width="11" stroke-linecap="round"/>${neck(wide * 0.4, 12)}${line(`M90 ${top + 20}V${top + 38}M110 ${top + 20}V${top + 38}`, accent, 4)}`,
    () => `<path d="${shape}" fill="#FFFDF8"/>${inside(`<rect x="${100 - wide * 0.55}" y="${top + 24}" width="${wide * 1.1}" height="90" rx="9" fill="${white ? '#7FA7C9' : color}"/>${line(`M${100 - wide * 0.44} ${top + 28}L${100 - wide * 0.5} ${top - 4}M${100 + wide * 0.44} ${top + 28}L${100 + wide * 0.5} ${top - 4}`, white ? '#7FA7C9' : color, 11)}${dots([[100 - wide * 0.42, top + 31, 4.5], [100 + wide * 0.42, top + 31, 4.5]], '#FFCE1F')}`)}${neck(wide * 0.4, 12)}`,
    () => `${base}${neck(wide * 0.36, 20)}<path d="M100 ${top + 16}L78 ${top - 8} 68 ${top + 10} 86 ${top + 26}ZM100 ${top + 16}L122 ${top - 8} 132 ${top + 10} 114 ${top + 26}Z" fill="${white ? '#E3E6EC' : pale}"/>${dots([[100, top + 32, 3.2], [100, top + 46, 3.2]], white ? '#A9B2C0' : pale)}`,
    () => `${base}${neck(wide * 0.4, 12)}<path d="M100 ${top + 10}C82 ${top + 28} 60 ${top + 18} 66 ${top + 2} 78 ${top - 6} 92 ${top} 100 ${top + 10}ZM100 ${top + 10}C118 ${top + 28} 140 ${top + 18} 134 ${top + 2} 122 ${top - 6} 108 ${top} 100 ${top + 10}Z" fill="${accent}"/>${dots([[100, top + 14, 4.5]], deep)}`,
    () => {
      const rx = wide * 0.76, ry = 24, round = (n, a, b, r) => Array.from({ length: n }, (_, i) => { const t = (Math.PI * i) / (n - 1); return [+(100 - a * Math.cos(t)).toFixed(1), +(top + 2 + b * Math.sin(t)).toFixed(1), r]; });
      const cloth = (more, fill) => `<ellipse cx="100" cy="${top + 2}" rx="${rx + more}" ry="${ry + more}" fill="${fill}"/>${dots(round(11, rx - 1, ry - 1, 5.6 + more), fill)}`;
      const flowers = [...round(10, rx * 0.9, ry * 0.95, 2.7), ...round(7, rx * 0.66, ry * 0.68, 2.4)], tones = ['#D8464F', '#8A9CB8', '#DDA23A'];
      return `${base}${cloth(1.2, deep)}${cloth(0, '#FFFDF8')}${tones.map((tone, i) => dots(flowers.filter((_, k) => k % 3 === i), tone)).join('')}${neck(wide * 0.42, 12)}`;
    },
  ][kind]();
}

export function drawPerson(p) {
  const skin = CHOICES.skin.colors[p.skin], red = mix(skin, '#F0503C', 0.42), hair = CHOICES.tone.colors[p.tone], iris = CHOICES.eyes.colors[p.eyes], dye = CHOICES.dye.colors[p.dye];
  const tie = dye === '#FFFDF8' ? '#F277A8' : dye, extra = CHOICES.extra.items[p.extra], glasses = p.glasses;
  const [behind, front] = HAIR[p.hair](hair, mix(hair, '#5A1038', 0.32), tie).map(lit);
  const body = { cy: 97, top: 152, wide: 54, neck: 17 }, chin = body.cy + 42 * 1.08, head = `translate(100 ${body.cy}) scale(1.2 1.08)`;
  const L = -20.4, R = 20.4, E = 8.3, M = 25; // where the eyes and the mouth are, for what goes on top of them

  // The eyes look a little up and to the side, at what is being played.
  const eye = (x) => `<circle cx="${x}" cy="14" r="26" fill="#fff"/><circle cx="${x + 6}" cy="11" r="18.500" fill="${iris}"/><circle cx="${x + 6}" cy="11" r="10.500" fill="#1E1512" opacity=".72"/><circle cx="${x + 12}" cy="4" r="5" fill="#fff"/>`;
  const brow = (x, turn) => (p.hair === 0 ? '' : `<ellipse cx="${x}" cy="-24" rx="12" ry="5.400" transform="rotate(${turn} ${x} -24)" fill="${mix(mix(hair, '#7A1E30', 0.3), skin, 0.12)}"/>`);
  const mouth = extra === 'Chupeta' ? '' : [
    `<path d="M-18 42Q0 48 18 42 16 65 0 65T-18 42Z" fill="#97303A"/><ellipse cx="0" cy="60" rx="8.500" ry="3.800" fill="#F2848A"/>`,
    line('M-17 45Q0 60 17 45', '#A6402F', 4.6),
    `<path d="M-10 46Q0 41 10 46 8 59 0 59T-10 46Z" fill="#A6343C"/><ellipse cx="0" cy="56" rx="5" ry="2.600" fill="#F2888A"/>`,
    `<path d="M-17 42Q0 48 17 42 15.300 63.300 0 63.300T-17 42Z" fill="#97303A"/><path d="M-5.700 43.500h5.100v4.500q0 2.500-2.500 2.500t-2.600-2.500ZM.6 43.500h5.100v4.500q0 2.500-2.600 2.500t-2.500-2.500Z" fill="#fff"/><ellipse cx="0" cy="59.300" rx="8.500" ry="3.400" fill="#F2848A"/>`,
  ][p.mouth];
  const dummy = extra === 'Chupeta' ? `<ellipse cx="0" cy="${M + 1}" rx="14" ry="9" fill="#4CC3EE"/><circle cx="0" cy="${M + 1}" r="6" fill="#FFFDF8"/><path d="M-6 ${M + 5}Q0 ${M + 16} 6 ${M + 5}" fill="none" stroke="#2F86B8" stroke-width="3"/>` : '';
  const frame = { 1: `<circle cx="${L}" cy="${E}" r="15"/><circle cx="${R}" cy="${E}" r="15"/>`, 2: `<rect x="${L - 15}" y="${E - 13}" width="30" height="26" rx="6"/><rect x="${R - 15}" y="${E - 13}" width="30" height="26" rx="6"/>`, 3: `<path d="M${L - 16} ${E - 11}H${L + 15}Q${L + 15} ${E + 14} ${L} ${E + 14}T${L - 16} ${E - 11}ZM${R + 16} ${E - 11}H${R - 15}Q${R - 15} ${E + 14} ${R} ${E + 14}T${R + 16} ${E - 11}Z"/>` }[glasses] ?? '';
  const spectacles = glasses ? `<g fill="${glasses === 3 ? '#2E3440' : '#fff'}" fill-opacity="${glasses === 3 ? 0.94 : 0.16}" stroke="${glasses === 3 ? '#2E3440' : INK}" stroke-width="3">${frame}</g>${line(`M${L + 15} ${E - 2}Q0 ${E - 6} ${R - 15} ${E - 2}M${L - 15} ${E - 3}L-43 ${E - 5}M${R + 15} ${E - 3}L43 ${E - 5}`, glasses === 3 ? '#2E3440' : INK, 3)}` : '';
  const freckles = extra === 'Sardas' ? dots([[-24, 30, 3], [-14, 37, 3], [-28, 41, 3], [24, 30, 3], [14, 37, 3], [28, 41, 3]], mix(skin, '#8A3B1E', 0.5)) : '';
  const onTop = {
    Laço: `<g transform="translate(24 -46) rotate(18)"><path d="M0 0C-10-16-26-14-24 0S-10 16 0 0C10-16 26-14 24 0S10 16 0 0Z" fill="#F0588F"/><circle r="6" fill="#C93A70"/></g>`,
    Flor: `<g transform="translate(-30 -36)">${dots([[0, -10, 7.5], [9.5, -3, 7.5], [6, 8, 7.5], [-6, 8, 7.5], [-9.5, -3, 7.5]], '#FFFDF8')}<circle r="6" fill="#FFCE1F"/></g>`,
    Gorro: `<path d="M-50-14C-54-54-26-72 0-72S54-54 50-14Z" fill="${tie}"/><rect x="-54" y="-27" width="108" height="19" rx="9.500" fill="${mix(tie, '#2A1A20', 0.2)}"/><circle cx="0" cy="-75" r="12" fill="#FFFDF8"/>`,
    Coroa: `<path d="M-34-38-40-70-18-54 0-78 18-54 40-70 34-38Q0-30-34-38Z" fill="#FFCE1F" stroke="#FFCE1F" stroke-width="4" stroke-linejoin="round"/>${dots([[0, -48, 4.5]], '#E5383B')}${dots([[-19, -46, 3.5], [19, -46, 3.5]], '#4CC3EE')}`,
  }[extra] ?? '';
  const clip = extra === 'Clipe da chupeta' ? `<g transform="translate(${100 + body.wide * 0.4} ${body.top + 20})">${dots([[2, 13, 2.6], [3, 18.500, 2.6], [3.500, 24, 2.6]], '#C2303B')}<ellipse rx="7.500" ry="10.500" transform="rotate(-8)" fill="#DB3B47"/>${line('M-2.500-5 0-3 2.500-5M-3 0 0 2 3 0M-2 5 0 6.500 2 5', '#FFFDF8', 1.7)}</g>` : '';
  // Under a hat, big hair on top of the head would stick through it.
  const tall = (extra === 'Gorro' || extra === 'Coroa') && [1, 4, 5, 11, 13].includes(p.hair);

  return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <g transform="${head}">${tall && p.hair !== 13 ? '' : behind}</g>
    ${clothing(p.clothes, dye, skin, body)}${clip}
    <path d="M${100 - body.neck} ${body.cy + 30}V${chin - 4}Q100 ${chin + 11} ${100 + body.neck} ${chin - 4}V${body.cy + 30}Z" fill="${mix(skin, '#8A3B1E', 0.13)}"/>
    <g transform="${head}">
      ${p.hair === 14 ? '' : `${dots([[-45, 10, 9.8], [45, 10, 9.8]], skin)}${dots([[-44.5, 10.500, 4.5], [44.5, 10.500, 4.5]], red)}`}
      <g transform="${FACE}">${lit(`<path d="M-99-8C-99-66-56-96 0-96S99-66 99-8C100 20 94 44 76 60 54 78 26 82 0 82S-54 78-76 60C-94 44-100 20-99-8Z" fill="${skin}"/>`)}
        <ellipse cx="-58" cy="44" rx="30" ry="22" fill="url(#cheek)"/><ellipse cx="60" cy="44" rx="30" ry="22" fill="url(#cheek)"/>${freckles}
        ${eye(-46)}${eye(46)}${brow(-46, -10)}${brow(48, 12)}<ellipse cx="0" cy="32" rx="6.500" ry="4.600" fill="${mix(skin, '#E8602C', 0.7)}"/>${mouth}</g>
      ${dummy}${tall ? '' : front}${spectacles}${onTop}
    </g></svg>`;
}
