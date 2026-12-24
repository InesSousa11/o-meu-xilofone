// The character people make for themselves: a head and shoulders, in the same
// paper cut-out style as the animals.

const INK = '#3B2A22';

// Every choice, in the order shown on the screen. A person is one index of each.
export const CHOICES = {
  age: { title: 'Idade', items: ['Bebé', 'Criança', 'Adulto'] },
  skin: { title: 'Pele', colors: ['#FFE3D0', '#FBD0AE', '#F2B98F', '#DDA078', '#C68459', '#A5663F', '#7F4A2C', '#5A3420'] },
  hair: { title: 'Cabelo', items: ['Sem cabelo', 'Tufo', 'Curto', 'Ao lado', 'Espetado', 'Caracóis', 'Franja', 'Comprido', 'Ondulado', 'Totós', 'Tranças', 'Carrapito', 'Rabo de cavalo', 'Afro'] },
  tone: { title: 'Cor do cabelo', colors: ['#2B2220', '#4B2E20', '#7A4B2C', '#A9713F', '#DBA545', '#F3D582', '#C9562B', '#A9ACB5', '#EDEDF0', '#F07BAE', '#4B8FE0', '#8E62CC'] },
  eyes: { title: 'Olhos', colors: ['#3A2418', '#7A4B26', '#A98237', '#4E9A57', '#4A90D9', '#8494A6'] },
  clothes: { title: 'Roupa', items: ['Camisola', 'Riscas', 'Bolinhas', 'Capuz', 'Jardineiras', 'Camisa', 'Vestido'] },
  dye: { title: 'Cor da roupa', colors: ['#E5383B', '#F78321', '#FFCE1F', '#55BF66', '#12908E', '#4CC3EE', '#2456B8', '#8A5FC6', '#F277A8', '#FFFDF8', '#5A5F6B'] },
  glasses: { title: 'Óculos', items: ['Sem óculos', 'Redondos', 'Quadrados', 'De sol'] },
  extra: { title: 'Mais', items: ['Nada', 'Laço', 'Flor', 'Gorro', 'Coroa', 'Chupeta', 'Sardas', 'Barba', 'Bigode'] },
  back: { title: 'Fundo', colors: ['#FFD9E2', '#FBDCC0', '#FFE7A6', '#D3EBC8', '#C9E9E4', '#CDE9F5', '#D6DEF8', '#E6DAF6'] },
};
export const FIRST_PERSON = { age: 0, skin: 1, hair: 1, tone: 2, eyes: 1, clothes: 0, dye: 5, glasses: 0, extra: 0, back: 0 };

const count = (key) => (CHOICES[key].items ?? CHOICES[key].colors).length;
export const isPerson = (p) => Boolean(p) && Object.keys(CHOICES).every((k) => Number.isInteger(p[k]) && p[k] >= 0 && p[k] < count(k));

const mix = (color, other, t) => {
  const part = (c, i) => parseInt(c.slice(i, i + 2), 16);
  return `#${[1, 3, 5].map((i) => Math.round(part(color, i) + (part(other, i) - part(color, i)) * t).toString(16).padStart(2, '0')).join('')}`;
};
const line = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dots = (list, color) => `<g fill="${color}">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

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
];

function clothing(kind, color, skin, body) {
  const deep = mix(color, '#2A1A20', 0.2), pale = mix(color, '#FFFFFF', 0.62), white = color === '#FFFDF8';
  const accent = white ? '#4CC3EE' : '#FFFDF8';
  const { top, wide } = body, l = 100 - wide, r = 100 + wide;
  const shape = `M${l} 204C${l} ${top + 26} ${l + 22} ${top + 4} 100 ${top}S${r} ${top + 26} ${r} 204Z`;
  const neck = (w, h, fill = skin) => `<path d="M${100 - w} ${top - 3}Q100 ${top + h} ${100 + w} ${top - 3}L${100 + w} ${top - 12}H${100 - w}Z" fill="${fill}"/>`;
  const base = `<path d="${shape}" fill="${color}"/>`;
  const clip = `<clipPath id="body-${top}-${wide}"><path d="${shape}"/></clipPath>`, inside = (d) => `${clip}<g clip-path="url(#body-${top}-${wide})">${d}</g>`;
  return [
    () => `${base}${line(`M82 ${top}Q100 ${top + 19} 118 ${top}`, deep, 6)}${neck(16, 14)}`,
    () => `${base}${inside([18, 36, 54].map((y) => `<rect x="0" y="${top + y}" width="200" height="9" fill="${accent}"/>`).join(''))}${neck(17, 15)}`,
    () => `${base}${inside(dots([[70, top + 24, 5], [130, top + 24, 5], [100, top + 32, 5], [56, top + 42, 5], [84, top + 48, 5], [116, top + 48, 5], [144, top + 42, 5]], accent))}${neck(17, 15)}`,
    () => `<path d="M62 ${top + 14}C58 ${top - 16} 142 ${top - 16} 138 ${top + 14} 122 ${top + 26} 78 ${top + 26} 62 ${top + 14}Z" fill="${deep}"/>${base}<path d="M68 ${top + 6}Q100 ${top + 32} 132 ${top + 6}" fill="none" stroke="${deep}" stroke-width="11" stroke-linecap="round"/>${neck(17, 15)}${line(`M90 ${top + 20}V${top + 38}M110 ${top + 20}V${top + 38}`, accent, 4)}`,
    () => `<path d="${shape}" fill="#FFFDF8"/>${inside(`<rect x="${100 - wide * 0.55}" y="${top + 24}" width="${wide * 1.1}" height="90" rx="9" fill="${white ? '#7FA7C9' : color}"/>${line(`M${100 - wide * 0.44} ${top + 28}L${100 - wide * 0.5} ${top - 4}M${100 + wide * 0.44} ${top + 28}L${100 + wide * 0.5} ${top - 4}`, white ? '#7FA7C9' : color, 11)}${dots([[100 - wide * 0.42, top + 31, 4.5], [100 + wide * 0.42, top + 31, 4.5]], '#FFCE1F')}`)}${neck(17, 15)}`,
    () => `${base}${neck(15, 24)}<path d="M100 ${top + 16}L78 ${top - 8} 68 ${top + 10} 86 ${top + 26}ZM100 ${top + 16}L122 ${top - 8} 132 ${top + 10} 114 ${top + 26}Z" fill="${white ? '#E3E6EC' : pale}"/>${dots([[100, top + 32, 3.2], [100, top + 46, 3.2]], white ? '#A9B2C0' : pale)}`,
    () => `${base}${neck(16, 14)}<path d="M100 ${top + 10}C82 ${top + 28} 60 ${top + 18} 66 ${top + 2} 78 ${top - 6} 92 ${top} 100 ${top + 10}ZM100 ${top + 10}C118 ${top + 28} 140 ${top + 18} 134 ${top + 2} 122 ${top - 6} 108 ${top} 100 ${top + 10}Z" fill="${accent}"/>${dots([[100, top + 14, 4.5]], deep)}`,
  ][kind]();
}

export function drawPerson(p) {
  const skin = CHOICES.skin.colors[p.skin], shade = mix(skin, '#8A3B1E', 0.2), blush = mix(skin, '#F0506A', 0.42);
  const hair = CHOICES.tone.colors[p.tone], hairShade = mix(hair, '#120A08', 0.2), iris = CHOICES.eyes.colors[p.eyes], dye = CHOICES.dye.colors[p.dye];
  // How big the head is, how low the eyes sit, and where the shoulders start.
  const age = [
    { x: 1.2, y: 1.08, cy: 98, eyes: 8, gap: 20, eye: 1.16, mouth: 25, top: 156, wide: 52, neck: 13 },
    { x: 1.02, y: 1, cy: 92, eyes: 4, gap: 17.5, eye: 1, mouth: 24, top: 150, wide: 62, neck: 14 },
    { x: 0.92, y: 1.02, cy: 84, eyes: 0, gap: 16.5, eye: 0.84, mouth: 25, top: 144, wide: 78, neck: 17 },
  ][p.age];
  const tie = dye === '#FFFDF8' ? '#F277A8' : dye;
  const [behind, front] = HAIR[p.hair](hair, hairShade, tie);
  const head = `translate(100 ${age.cy}) scale(${age.x} ${age.y})`;
  const extra = CHOICES.extra.items[p.extra], glasses = p.glasses;
  const hat = extra === 'Gorro' || extra === 'Coroa';
  const L = -age.gap, R = age.gap, E = age.eyes, s = age.eye;

  const eye = (x) => `<ellipse cx="${x}" cy="${E}" rx="${9 * s}" ry="${10.5 * s}" fill="#fff"/><circle cx="${x}" cy="${E + 0.5}" r="${7.6 * s}" fill="${iris}"/><circle cx="${x}" cy="${E + 0.5}" r="${4.2 * s}" fill="#1E1512"/><circle cx="${x + 2.6 * s}" cy="${E - 2.6 * s}" r="${2.3 * s}" fill="#fff"/>`;
  const brow = p.hair === 0 && p.age === 0 ? '' : line(`M${L - 7} ${E - 16 * s}Q${L} ${E - 20 * s} ${L + 7} ${E - 16 * s}M${R - 7} ${E - 16 * s}Q${R} ${E - 20 * s} ${R + 7} ${E - 16 * s}`, mix(hairShade, skin, 0.15), 3.2);
  const M = age.mouth;
  const mouth = extra === 'Chupeta'
    ? `<ellipse cx="0" cy="${M + 1}" rx="14" ry="9" fill="#4CC3EE"/><circle cx="0" cy="${M + 1}" r="6" fill="#FFFDF8"/><path d="M-6 ${M + 5}Q0 ${M + 16} 6 ${M + 5}" fill="none" stroke="#2F86B8" stroke-width="3"/>`
    : extra === 'Bigode' || extra === 'Barba' ? line(`M-7 ${M + 1}Q0 ${M + 6} 7 ${M + 1}`, '#B4483F', 3.6)
      : `<path d="M-10 ${M - 3}Q0 ${M + 1} 10 ${M - 3}Q8 ${M + 9} 0 ${M + 9}T-10 ${M - 3}Z" fill="#9B2F35"/><path d="M-5 ${M + 5}Q0 ${M + 2} 5 ${M + 5}Q3 ${M + 9} 0 ${M + 9}T-5 ${M + 5}Z" fill="#F47C86"/>`;
  const frame = { 1: `<circle cx="${L}" cy="${E}" r="14.500"/><circle cx="${R}" cy="${E}" r="14.500"/>`, 2: `<rect x="${L - 14}" y="${E - 11}" width="28" height="23" rx="6"/><rect x="${R - 14}" y="${E - 11}" width="28" height="23" rx="6"/>`, 3: `<path d="M${L - 15} ${E - 10}H${L + 14}Q${L + 14} ${E + 13} ${L} ${E + 13}T${L - 15} ${E - 10}ZM${R + 15} ${E - 10}H${R - 14}Q${R - 14} ${E + 13} ${R} ${E + 13}T${R + 15} ${E - 10}Z"/>` }[glasses] ?? '';
  const spectacles = glasses ? `<g fill="${glasses === 3 ? '#2E3440' : '#fff'}" fill-opacity="${glasses === 3 ? 0.94 : 0.16}" stroke="${glasses === 3 ? '#2E3440' : INK}" stroke-width="3">${frame}</g>${line(`M${L + 14} ${E - 2}Q0 ${E - 7} ${R - 14} ${E - 2}M${L - 14} ${E - 3}L-43 ${E - 5}M${R + 14} ${E - 3}L43 ${E - 5}`, glasses === 3 ? '#2E3440' : INK, 3)}` : '';
  const beard = extra === 'Barba' ? `<path d="M-44 2C-44 36-24 52 0 52S44 36 44 2C40 14 34 16 24 14 14 10 8 12 0 15-8 12-14 10-24 14-34 16-40 14-44 2Z" fill="${hair}"/>` : '';
  const moustache = extra === 'Bigode' ? `<path d="M0 ${M - 8}C6 ${M - 14} 18 ${M - 10} 22 ${M - 2} 14 ${M + 2} 6 ${M} 0 ${M - 4}-6 ${M}-14 ${M + 2}-22 ${M - 2}-18 ${M - 10}-6 ${M - 14} 0 ${M - 8}Z" fill="${hair}"/>` : '';
  const freckles = extra === 'Sardas' ? dots([[-29, 16, 1.7], [-23, 19, 1.7], [-32, 21, 1.7], [29, 16, 1.7], [23, 19, 1.7], [32, 21, 1.7], [-6, 12, 1.5], [6, 12, 1.5]], mix(skin, '#8A3B1E', 0.5)) : '';
  const onTop = {
    Laço: `<g transform="translate(24 -46) rotate(18)"><path d="M0 0C-10-16-26-14-24 0S-10 16 0 0C10-16 26-14 24 0S10 16 0 0Z" fill="#F0588F"/><circle r="6" fill="#C93A70"/></g>`,
    Flor: `<g transform="translate(-30 -36)">${dots([[0, -10, 7.5], [9.5, -3, 7.5], [6, 8, 7.5], [-6, 8, 7.5], [-9.5, -3, 7.5]], '#FFFDF8')}<circle r="6" fill="#FFCE1F"/></g>`,
    Gorro: `<path d="M-48-14C-52-52-26-70 0-70S52-52 48-14Z" fill="${tie}"/><rect x="-52" y="-26" width="104" height="19" rx="9.500" fill="${mix(tie, '#2A1A20', 0.2)}"/><circle cx="0" cy="-73" r="12" fill="#FFFDF8"/>`,
    Coroa: `<path d="M-34-38-40-70-18-54 0-78 18-54 40-70 34-38Q0-30-34-38Z" fill="#FFCE1F" stroke="#FFCE1F" stroke-width="4" stroke-linejoin="round"/>${dots([[0, -48, 4.5]], '#E5383B')}${dots([[-19, -46, 3.5], [19, -46, 3.5]], '#4CC3EE')}`,
  }[extra] ?? '';
  // Under a hat, big hair on top of the head would stick through it.
  const tall = hat && [1, 4, 5, 11, 13].includes(p.hair);

  return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <g transform="${head}">${tall && p.hair !== 13 ? '' : behind}</g>
    <path d="M${100 - age.neck} ${age.cy + 26}V${age.top + 8}Q100 ${age.top + 20} ${100 + age.neck} ${age.top + 8}V${age.cy + 26}Z" fill="${shade}"/>
    ${clothing(p.clothes, dye, skin, age)}
    <g transform="${head}">
      <circle cx="-44" cy="6" r="9.500" fill="${skin}"/><circle cx="44" cy="6" r="9.500" fill="${skin}"/><circle cx="-44" cy="6" r="4.500" fill="${shade}"/><circle cx="44" cy="6" r="4.500" fill="${shade}"/>
      <path d="M0-46C28-46 44-26 44 0 44 30 24 46 0 46S-44 30-44 0C-44-26-28-46 0-46Z" fill="${skin}"/>${beard}
      <ellipse cx="${L - 10}" cy="${E + 14}" rx="8" ry="6" fill="${blush}" opacity=".65"/><ellipse cx="${R + 10}" cy="${E + 14}" rx="8" ry="6" fill="${blush}" opacity=".65"/>${freckles}
      ${eye(L)}${eye(R)}${brow}${line(`M-3.5 ${(E + M) / 2 + 1}Q0 ${(E + M) / 2 + 4} 3.5 ${(E + M) / 2 + 1}`, mix(skin, '#7A2E1A', 0.42), 3)}${mouth}${moustache}
      ${tall ? '' : front}${spectacles}${onTop}
    </g></svg>`;
}
