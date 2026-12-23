// All drawings, made of simple paper cut-out shapes. No image files needed.

const INK = '#3B2A22';

const eyes = (x1, x2, y, r = 6) => `
  <circle cx="${x1}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${INK}"/>
  <circle cx="${x1 + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.33}" fill="#fff"/>
  <circle cx="${x2 + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.33}" fill="#fff"/>`;

const smile = (x, y, w = 12) =>
  `<path d="M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;

const svg = (body, box = '0 0 200 200') =>
  `<svg viewBox="${box}" aria-hidden="true" focusable="false">${body}</svg>`;

export const ART = {
  duck: svg(`
    <path d="M62 112 C58 152 84 170 116 170 C158 170 182 142 180 96 C166 112 150 114 134 108 C112 100 74 88 62 112Z" fill="#FFC928"/>
    <circle cx="78" cy="74" r="40" fill="#FFD84F"/>
    <path d="M74 36 C72 24 82 18 90 22 C84 26 86 32 86 37Z" fill="#FFC928"/>
    <path d="M44 74 C26 70 14 78 12 86 C24 96 42 94 50 88Z" fill="#F58220"/>
    <path d="M14 86 C26 88 38 87 49 84" fill="none" stroke="#C75F0C" stroke-width="3" stroke-linecap="round"/>
    <path d="M102 120 C112 108 142 112 154 118 C150 142 124 152 108 142 C100 137 97 128 102 120Z" fill="#F2AE0C"/>
    <circle cx="64" cy="66" r="6.5" fill="${INK}"/><circle cx="66.300" cy="63.700" r="2.200" fill="#fff"/>
    <circle cx="80" cy="86" r="8" fill="#FF9E7A" opacity=".75"/>
    <path d="M10 160 Q28 146 46 160 T82 160 T118 160 T154 160 T190 160 L190 178 Q190 190 178 190 L22 190 Q10 190 10 178Z" fill="#5BBCE4"/>
    <path d="M30 176 Q40 168 50 176 M92 178 Q102 170 112 178 M146 175 Q156 167 166 175" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`),

  balloon: svg(`
    <path d="M18 128 C10 114 26 102 38 108 C44 94 66 96 68 112 C80 112 82 128 70 130 L26 130 C22 130 20 130 18 128Z" fill="#fff"/>
    <path d="M136 60 C132 48 146 40 156 46 C162 34 182 38 182 52 C194 54 192 68 182 68 L144 68 C140 68 137 64 136 60Z" fill="#fff"/>
    <path d="M100 150 C88 164 114 174 100 192" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M100 138 L88 154 L112 154Z" fill="#B7222C"/>
    <path d="M100 12 C138 12 158 42 156 74 C154 108 124 142 100 142 C76 142 46 108 44 74 C42 42 62 12 100 12Z" fill="#E5383B"/>
    <path d="M62 62 C62 44 72 32 84 28" fill="none" stroke="#FF9A94" stroke-width="9" stroke-linecap="round"/>
    ${eyes(84, 116, 78)}
    <circle cx="70" cy="92" r="8" fill="#FF8A84"/><circle cx="130" cy="92" r="8" fill="#FF8A84"/>
    ${smile(100, 94)}`),

  star: svg(`
    <path d="M100 26 L122 74 L174 80 L135 115 L146 167 L100 141 L54 167 L65 115 L26 80 L78 74Z"
      fill="#FFCE1F" stroke="#FFCE1F" stroke-width="22" stroke-linejoin="round"/>
    <path d="M100 38 L116 80 L100 128 L84 80Z" fill="#FFDD5C" opacity=".6"/>
    ${eyes(82, 118, 94, 6.5)}
    <circle cx="68" cy="110" r="8.500" fill="#FF9E5E" opacity=".8"/><circle cx="132" cy="110" r="8.500" fill="#FF9E5E" opacity=".8"/>
    ${smile(100, 110)}
    <circle cx="24" cy="34" r="6" fill="#FFE99A"/><circle cx="176" cy="30" r="8" fill="#FFE99A"/><circle cx="182" cy="152" r="5" fill="#FFE99A"/><circle cx="16" cy="140" r="7" fill="#FFE99A"/>`),

  cow: svg(`
    <path d="M58 48 C46 42 44 26 50 18 C56 30 68 34 76 38Z" fill="#E9D3A6"/>
    <path d="M142 48 C154 42 156 26 150 18 C144 30 132 34 124 38Z" fill="#E9D3A6"/>
    <path d="M50 66 C32 52 14 60 10 74 C22 90 42 88 54 82Z" fill="#7A4B32"/>
    <path d="M150 66 C168 52 186 60 190 74 C178 90 158 88 146 82Z" fill="#7A4B32"/>
    <path d="M44 70 C33 65 25 68 21 74 C28 80 39 80 47 78Z" fill="#F6B3B0"/>
    <path d="M156 70 C167 65 175 68 179 74 C172 80 161 80 153 78Z" fill="#F6B3B0"/>
    <path d="M100 32 C138 32 156 58 152 96 C150 128 142 172 100 172 C58 172 50 128 48 96 C44 58 62 32 100 32Z" fill="#FFFDF8"/>
    <path d="M104 32 C138 32 156 58 152 94 C150 110 132 112 122 98 C110 82 100 58 104 32Z" fill="#7A4B32"/>
    <ellipse cx="100" cy="142" rx="50" ry="34" fill="#F9BDBA"/>
    <ellipse cx="82" cy="136" rx="6" ry="8" fill="#B9615F"/><ellipse cx="118" cy="136" rx="6" ry="8" fill="#B9615F"/>
    <path d="M86 156 Q100 167 114 156" fill="none" stroke="#B9615F" stroke-width="4.500" stroke-linecap="round"/>
    <circle cx="76" cy="90" r="7" fill="${INK}"/><circle cx="78.500" cy="87.500" r="2.300" fill="#fff"/>
    <circle cx="126" cy="90" r="10" fill="#FFFDF8"/><circle cx="126" cy="90" r="7" fill="${INK}"/><circle cx="128.500" cy="87.500" r="2.300" fill="#fff"/>
    <path d="M88 34 C92 20 108 20 112 34 C106 44 94 44 88 34Z" fill="#5E3823"/>`),

  guitar: svg(`
    <g transform="rotate(24 100 100)">
      <rect x="90" y="4" width="20" height="92" rx="5" fill="#6B4027"/>
      <rect x="84" y="-10" width="32" height="28" rx="7" fill="#8A5433"/>
      <circle cx="80" cy="-2" r="5" fill="#F2C14E"/><circle cx="80" cy="11" r="5" fill="#F2C14E"/>
      <circle cx="120" cy="-2" r="5" fill="#F2C14E"/><circle cx="120" cy="11" r="5" fill="#F2C14E"/>
      <path d="M100 72 C128 68 142 84 138 102 C136 112 142 118 148 128 C162 154 140 186 100 186 C60 186 38 154 52 128 C58 118 64 112 62 102 C58 84 72 68 100 72Z" fill="#E8893A"/>
      <path d="M100 80 C122 77 133 88 130 102 C128 114 134 121 140 132 C150 154 132 178 100 178 C68 178 50 154 60 132 C66 121 72 114 70 102 C67 88 78 77 100 80Z" fill="#F6A85B"/>
      <circle cx="100" cy="106" r="17" fill="#5E3823"/>
      <path d="M94 18 V166 M100 18 V166 M106 18 V166" stroke="#FFF3DC" stroke-width="1.800"/>
      <rect x="80" y="164" width="40" height="9" rx="4.500" fill="#6B4027"/>
      <circle cx="78" cy="138" r="6.500" fill="${INK}"/><circle cx="80.300" cy="135.700" r="2.200" fill="#fff"/>
      <circle cx="122" cy="138" r="6.500" fill="${INK}"/><circle cx="124.300" cy="135.700" r="2.200" fill="#fff"/>
      <circle cx="67" cy="150" r="6.500" fill="#F0703A" opacity=".7"/><circle cx="133" cy="150" r="6.500" fill="#F0703A" opacity=".7"/>
      ${smile(100, 146, 11)}
    </g>`),

  bell: svg(`
    <circle cx="100" cy="166" r="15" fill="#B9770E"/>
    <path d="M100 34 C136 34 148 64 150 96 C152 124 160 134 172 146 C178 154 172 162 164 162 L36 162 C28 162 22 154 28 146 C40 134 48 124 50 96 C52 64 64 34 100 34Z" fill="#F6B92B"/>
    <path d="M66 92 C67 70 73 58 84 50" fill="none" stroke="#FFE08A" stroke-width="9" stroke-linecap="round"/>
    <path d="M34 146 L166 146" stroke="#DB9A14" stroke-width="7" stroke-linecap="round"/>
    <path d="M98 34 C78 8 48 12 50 30 C52 48 80 46 98 36Z" fill="#D92F3A"/>
    <path d="M102 34 C122 8 152 12 150 30 C148 48 120 46 102 36Z" fill="#D92F3A"/>
    <circle cx="100" cy="34" r="11" fill="#A91D28"/>
    ${eyes(84, 116, 98)}
    <circle cx="70" cy="112" r="8" fill="#F2853A" opacity=".75"/><circle cx="130" cy="112" r="8" fill="#F2853A" opacity=".75"/>
    ${smile(100, 112)}`),
};

const line = (d, w = 8) =>
  `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

export const ICONS = {
  home: svg(`<path d="M14 48 L50 16 L86 48 V80 Q86 86 80 86 H60 V62 H40 V86 H20 Q14 86 14 80Z" fill="currentColor" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>`, '0 0 100 100'),
  gear: svg(`<g fill="currentColor">${[0, 45, 90, 135].map((a) => `<rect x="42" y="10" width="16" height="80" rx="6" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="28"/></g><circle cx="50" cy="50" r="12" fill="var(--hole, #FFF6E6)"/>`, '0 0 100 100'),
  ear: svg(line('M30 42 C30 22 44 12 58 14 C76 16 82 34 76 48 C71 60 60 62 60 74 C60 86 44 92 36 80') + line('M45 44 C45 34 52 29 58 31 C66 34 65 46 56 50'), '0 0 100 100'),
  mallet: svg(`<path d="M40 60 L84 16" stroke="#8A5433" stroke-width="9" stroke-linecap="round"/><circle cx="32" cy="68" r="21" fill="#5E3823"/><path d="M20 64 C21 57 26 53 32 52" fill="none" stroke="#A9744F" stroke-width="5" stroke-linecap="round"/>`, '0 0 100 100'),
  again: svg(line('M78 34 A34 34 0 1 0 84 56', 10) + line('M80 12 V36 H56', 10), '0 0 100 100'),
  next: svg(line('M16 50 H82 M56 22 L84 50 L56 78', 11), '0 0 100 100'),
  share: svg(line('M50 62 V12 M32 29 L50 11 L68 29', 7) + line('M34 42 H22 V88 H78 V42 H66', 7), '0 0 100 100'),
  add: svg(`<rect x="14" y="14" width="72" height="72" rx="18" fill="none" stroke="currentColor" stroke-width="7"/>` + line('M50 34 V66 M34 50 H66', 7), '0 0 100 100'),
  tick: svg(line('M20 54 L42 76 L82 28', 11), '0 0 100 100'),
};

// The present: the lid and bow are separate groups so they can fly off.
export const GIFT = svg(`
  <ellipse cx="150" cy="286" rx="118" ry="12" fill="#000" opacity=".18"/>
  <g class="gift-box">
    <path d="M44 138 H256 V270 Q256 284 242 284 H58 Q44 284 44 270Z" fill="#D92F3A"/>
    <path d="M44 138 H256 V156 H44Z" fill="#A91D28"/>
    <g fill="#F2636A"><circle cx="76" cy="184" r="7"/><circle cx="104" cy="222" r="7"/><circle cx="72" cy="252" r="7"/><circle cx="226" cy="184" r="7"/><circle cx="198" cy="222" r="7"/><circle cx="228" cy="252" r="7"/></g>
    <rect x="132" y="138" width="36" height="146" fill="#F6B92B"/>
  </g>
  <g class="gift-lid">
    <rect x="32" y="100" width="236" height="46" rx="10" fill="#E5474F"/>
    <rect x="132" y="100" width="36" height="46" fill="#FFCB4A"/>
    <g class="gift-bow">
      <path d="M146 98 C110 34 52 44 58 76 C64 104 116 106 146 100Z" fill="#F6B92B"/>
      <path d="M154 98 C190 34 248 44 242 76 C236 104 184 106 154 100Z" fill="#F6B92B"/>
      <path d="M138 92 C116 62 84 60 84 76 C86 90 114 94 138 95Z" fill="#D7950F"/>
      <path d="M162 92 C184 62 216 60 216 76 C214 90 186 94 162 95Z" fill="#D7950F"/>
      <circle cx="150" cy="96" r="17" fill="#FFCB4A"/>
    </g>
  </g>`, '0 0 300 300');
