// The pictures people can choose for their profile. The first one is the default.

import { ART } from './art.js';

const INK = '#3B2A22';
const eye = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.34}" fill="#fff"/>`;
const eyes = (left, right, y, r) => eye(left, y, r) + eye(right, y, r);
const cheeks = (left, right, y, color, r = 10) => `<g fill="${color}" opacity=".7"><circle cx="${left}" cy="${y}" r="${r}"/><circle cx="${right}" cy="${y}" r="${r}"/></g>`;
const stroke = (d, color = INK, w = 5) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const muzzle = (y) => stroke(`M100 ${y}V${y + 7}M86 ${y + 10}Q93 ${y + 19} 100 ${y + 8}Q107 ${y + 19} 114 ${y + 10}`);
const svg = (body) => `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">${body}</svg>`;

export const AVATARS = {
  bird: { name: 'Pássaro', back: '#FFD9E2', art: ART.bird },

  cat: { name: 'Gato', back: '#CDE9F5', art: svg(`
    <path d="M40 98 38 32Q39 22 48 28L84 54ZM160 98 162 32Q161 22 152 28L116 54Z" fill="#F29A45"/>
    <path d="M50 74 49 46 70 60ZM150 74 151 46 130 60Z" fill="#FFC4B0"/>
    <path d="M100 46C142 46 168 74 168 110 168 148 138 172 100 172S32 148 32 110C32 74 58 46 100 46Z" fill="#F6AC5C"/>
    <path d="M100 46V74M80 49 84 70M120 49 116 70" stroke="#D97B25" stroke-width="8" stroke-linecap="round"/>
    <path d="M33 118H52M36 134 54 130M167 118H148M164 134 146 130" stroke="#D97B25" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="100" cy="138" rx="32" ry="23" fill="#FFF1DD"/>
    ${eyes(72, 128, 106)}${cheeks(56, 144, 130, '#FF8E6E')}
    <path d="M91 123H109L100 133Z" fill="#E8667A"/>${muzzle(132)}`) },

  dog: { name: 'Cão', back: '#D8EDCB', art: svg(`
    <path d="M100 38C140 38 160 66 160 106 160 148 136 174 100 174S40 148 40 106C40 66 60 38 100 38Z" fill="#E3B27C"/>
    <path d="M100 38C82 38 68 44 58 54 70 74 92 74 100 60 108 74 130 74 142 54 132 44 118 38 100 38Z" fill="#F6E2C4"/>
    <path d="M62 48C36 40 18 62 18 96 18 124 32 138 44 130 56 120 54 78 66 60ZM138 48C164 40 182 62 182 96 182 124 168 138 156 130 144 120 146 78 134 60Z" fill="#8A5433"/>
    <ellipse cx="100" cy="136" rx="37" ry="29" fill="#FFF3E0"/>
    <path d="M89 150H111V160Q111 172 100 172T89 160Z" fill="#F2808E"/>
    ${eyes(76, 124, 98)}${cheeks(58, 142, 122, '#F0906A')}
    <path d="M86 118Q100 108 114 118 113 131 100 133 87 131 86 118Z" fill="${INK}"/>${muzzle(133)}`) },

  rabbit: { name: 'Coelho', back: '#F9D3DE', art: svg(`
    <path d="M78 78C54 62 46 12 64 8 84 6 94 42 94 74ZM122 78C146 62 154 12 136 8 116 6 106 42 106 74Z" fill="#FFFDF8"/>
    <path d="M78 66C66 52 62 24 68 22 76 22 84 44 86 66ZM122 66C134 52 138 24 132 22 124 22 116 44 114 66Z" fill="#F9B6C4"/>
    <path d="M100 62C140 62 162 88 162 122 162 156 136 178 100 178S38 156 38 122C38 88 60 62 100 62Z" fill="#FFFDF8"/>
    ${eyes(76, 124, 114)}${cheeks(58, 142, 136, '#F68FA6')}
    <path d="M91 129H109L100 138Z" fill="#EE7F97"/>${muzzle(137)}
    <path d="M93 153H107V163Q107 167 103 167H97Q93 167 93 163Z" fill="#fff" stroke="#D8CBBB" stroke-width="2.500"/>`) },

  bear: { name: 'Urso', back: '#FCE3B4', art: svg(`
    <circle cx="50" cy="58" r="25" fill="#9A6440"/><circle cx="150" cy="58" r="25" fill="#9A6440"/><circle cx="50" cy="59" r="12" fill="#D9A47E"/><circle cx="150" cy="59" r="12" fill="#D9A47E"/>
    <path d="M100 40C144 40 168 70 168 110 168 150 140 174 100 174S32 150 32 110C32 70 56 40 100 40Z" fill="#B57B52"/>
    <ellipse cx="100" cy="134" rx="37" ry="30" fill="#F6DDBF"/>
    ${eyes(72, 128, 98)}${cheeks(54, 146, 124, '#EE8A63')}
    <path d="M86 118Q100 108 114 118 113 131 100 133 87 131 86 118Z" fill="${INK}"/>${muzzle(133)}`) },

  fox: { name: 'Raposa', back: '#CFEADF', art: svg(`
    <path d="M34 100 28 26Q29 16 38 22L84 58ZM166 100 172 26Q171 16 162 22L116 58Z" fill="#E56E2E"/><path d="M42 72 39 42 66 62ZM158 72 161 42 134 62Z" fill="#4A2C22"/>
    <path d="M100 48C146 48 172 80 172 104 166 136 128 176 100 176S34 136 28 104C28 80 54 48 100 48Z" fill="#F0803C"/>
    <path d="M28 104C44 100 70 108 84 132 90 142 94 146 100 146S110 142 116 132C130 108 156 100 172 104 166 136 128 176 100 176S34 136 28 104Z" fill="#FFF6EA"/>
    ${eyes(70, 130, 102)}${cheeks(56, 144, 126, '#F9A77E')}
    <path d="M87 142Q100 134 113 142 111 154 100 156 89 154 87 142Z" fill="${INK}"/>`) },

  owl: { name: 'Mocho', back: '#FBDCC0', art: svg(`
    <path d="M42 74 36 26Q38 18 46 24L78 46ZM158 74 164 26Q162 18 154 24L122 46Z" fill="#7A5AA6"/>
    <path d="M100 36C146 36 166 68 166 112 166 154 138 180 100 180S34 154 34 112C34 68 54 36 100 36Z" fill="#9272BE"/>
    <path d="M100 118C126 118 140 136 138 154 130 172 116 180 100 180S70 172 62 154C60 136 74 118 100 118Z" fill="#E6D8F3"/>
    ${stroke('M82 146Q88 153 94 146M106 146Q112 153 118 146M94 162Q100 169 106 162', '#9272BE', 4.5)}
    <circle cx="70" cy="90" r="31" fill="#FFF6EA"/><circle cx="130" cy="90" r="31" fill="#FFF6EA"/>${eyes(72, 128, 91, 14)}
    <path d="M88 104H112L100 124Z" fill="#F9A83A" stroke="#F9A83A" stroke-width="4" stroke-linejoin="round"/>`) },

  panda: { name: 'Panda', back: '#C9E8C9', art: svg(`
    <circle cx="48" cy="56" r="26" fill="#3A3540"/><circle cx="152" cy="56" r="26" fill="#3A3540"/>
    <path d="M100 38C146 38 170 70 170 110 170 150 140 174 100 174S30 150 30 110C30 70 54 38 100 38Z" fill="#FFFDF8"/>
    <ellipse cx="68" cy="102" rx="21" ry="26" transform="rotate(24 68 102)" fill="#3A3540"/><ellipse cx="132" cy="102" rx="21" ry="26" transform="rotate(-24 132 102)" fill="#3A3540"/>
    <circle cx="72" cy="99" r="10" fill="#fff"/><circle cx="128" cy="99" r="10" fill="#fff"/>${eyes(73, 127, 100, 6.5)}
    ${cheeks(52, 148, 138, '#F79BB0')}<path d="M89 125Q100 118 111 125 109 135 100 136 91 135 89 125Z" fill="#3A3540"/>${muzzle(136)}`) },

  lion: { name: 'Leão', back: '#CBE7F7', art: svg(`
    <g fill="#D9772B">${Array.from({ length: 12 }, (_, i) => `<circle cx="${(100 + 66 * Math.cos(i * Math.PI / 6)).toFixed(1)}" cy="${(102 + 66 * Math.sin(i * Math.PI / 6)).toFixed(1)}" r="27"/>`).join('')}<circle cx="100" cy="102" r="68"/></g>
    <circle cx="58" cy="60" r="16" fill="#F7BE58"/><circle cx="142" cy="60" r="16" fill="#F7BE58"/><circle cx="58" cy="60" r="7" fill="#D9772B"/><circle cx="142" cy="60" r="7" fill="#D9772B"/>
    <circle cx="100" cy="106" r="57" fill="#FBCB6B"/><ellipse cx="100" cy="132" rx="29" ry="22" fill="#FFF1D2"/>
    ${eyes(77, 123, 100)}${cheeks(62, 138, 121, '#F58F52', 9)}<path d="M88 118H112L100 130Z" fill="#8A4A2A" stroke="#8A4A2A" stroke-width="4" stroke-linejoin="round"/>${muzzle(130)}`) },

  penguin: { name: 'Pinguim', back: '#FFE3A8', art: svg(`
    <path d="M100 26C146 26 168 62 168 108 168 154 140 180 100 180S32 154 32 108C32 62 54 26 100 26Z" fill="#35507E"/>
    <path d="M100 80C112 54 152 60 150 100 150 118 146 130 146 142 140 166 122 180 100 180S60 166 54 142C54 130 50 118 50 100 48 60 88 54 100 80Z" fill="#FFFDF8"/>
    ${eyes(76, 124, 100)}${cheeks(62, 138, 124, '#F79BB0')}
    <path d="M80 114Q100 100 120 114 112 132 100 132T80 114Z" fill="#F9A03A"/>${stroke('M82 115Q100 122 118 115', '#D9771C', 3.5)}`) },

  frog: { name: 'Rã', back: '#FBD0DA', art: svg(`
    <circle cx="62" cy="58" r="30" fill="#5DB865"/><circle cx="138" cy="58" r="30" fill="#5DB865"/>
    <path d="M100 58C152 58 178 88 178 118 178 152 144 172 100 172S22 152 22 118C22 88 48 58 100 58Z" fill="#6CC774"/>
    <path d="M100 126C140 126 164 134 170 140 158 162 132 172 100 172S42 162 30 140C36 134 60 126 100 126Z" fill="#CDEFC4"/>
    <circle cx="62" cy="58" r="20" fill="#FFFDF8"/><circle cx="138" cy="58" r="20" fill="#FFFDF8"/>${eyes(64, 136, 59, 11)}
    ${cheeks(44, 156, 118, '#F68FA6', 11)}<circle cx="91" cy="98" r="3" fill="#3C8A48"/><circle cx="109" cy="98" r="3" fill="#3C8A48"/>${stroke('M62 118Q100 152 138 118')}`) },

  elephant: { name: 'Elefante', back: '#E3D8F4', art: svg(`
    <path d="M58 52C26 30 4 58 8 98 12 132 38 142 58 124ZM142 52C174 30 196 58 192 98 188 132 162 142 142 124Z" fill="#7F9CBC"/><path d="M52 66C34 54 20 72 22 98 24 116 40 122 52 112ZM148 66C166 54 180 72 178 98 176 116 160 122 148 112Z" fill="#F4B9C6"/>
    <path d="M100 34C138 34 156 62 156 98 156 134 136 154 100 154S44 134 44 98C44 62 62 34 100 34Z" fill="#9DB7D3"/>
    <path d="M82 106C82 98 118 98 118 106V152C118 164 124 166 132 162 140 160 142 172 134 178 116 188 82 182 82 152Z" fill="#9DB7D3"/>${stroke('M84 126Q100 132 116 126M84 142Q100 148 116 142', '#7F9CBC', 4.5)}
    ${eyes(72, 128, 92)}${cheeks(60, 140, 115, '#F68FA6', 9)}`) },

  pig: { name: 'Porco', back: '#D4ECF7', art: svg(`
    <path d="M44 70C30 50 34 26 44 24 60 26 76 40 82 52ZM156 70C170 50 166 26 156 24 140 26 124 40 118 52Z" fill="#EE8FA6"/>
    <path d="M100 42C144 42 170 72 170 110 170 150 140 174 100 174S30 150 30 110C30 72 56 42 100 42Z" fill="#F9B4C3"/>
    ${eyes(68, 132, 100)}${cheeks(52, 148, 126, '#F0768F')}<ellipse cx="100" cy="126" rx="31" ry="22" fill="#F08DA4"/><ellipse cx="89" cy="126" rx="5.500" ry="8" fill="#B94F69"/><ellipse cx="111" cy="126" rx="5.500" ry="8" fill="#B94F69"/>${stroke('M86 156Q100 166 114 156')}`) },

  monkey: { name: 'Macaco', back: '#FFE7A6', art: svg(`
    <circle cx="28" cy="102" r="24" fill="#8A5A3C"/><circle cx="172" cy="102" r="24" fill="#8A5A3C"/><circle cx="28" cy="102" r="13" fill="#F2C9A0"/><circle cx="172" cy="102" r="13" fill="#F2C9A0"/>
    <path d="M100 30C144 30 166 62 166 102 166 148 140 176 100 176S34 148 34 102C34 62 56 30 100 30Z" fill="#8A5A3C"/>
    <path d="M100 76C108 60 146 58 148 90 149 104 144 112 146 124 148 152 126 168 100 168S52 152 54 124C56 112 51 104 52 90 54 58 92 60 100 76Z" fill="#F6D3AE"/>
    ${eyes(76, 124, 96)}${cheeks(66, 134, 128, '#F08E68')}<circle cx="94" cy="118" r="3" fill="#8A5A3C"/><circle cx="106" cy="118" r="3" fill="#8A5A3C"/>${stroke('M76 134Q100 158 124 134')}`) },

  koala: { name: 'Coala', back: '#FBD6DF', art: svg(`
    <circle cx="36" cy="72" r="33" fill="#8E9AA8"/><circle cx="164" cy="72" r="33" fill="#8E9AA8"/><circle cx="36" cy="74" r="19" fill="#F6E9EC"/><circle cx="164" cy="74" r="19" fill="#F6E9EC"/>
    <path d="M100 38C144 38 164 70 164 110 164 150 138 174 100 174S36 150 36 110C36 70 56 38 100 38Z" fill="#A7B3C0"/>
    ${eyes(70, 130, 102)}${cheeks(56, 144, 128, '#F29AB0')}<path d="M100 86C114 86 118 102 118 118 118 130 110 136 100 136S82 130 82 118C82 102 86 86 100 86Z" fill="#3F444D"/>${stroke('M86 148Q100 160 114 148')}`) },

  tiger: { name: 'Tigre', back: '#CFEBD3', art: svg(`
    <circle cx="48" cy="52" r="23" fill="#F28A32"/><circle cx="152" cy="52" r="23" fill="#F28A32"/><circle cx="48" cy="53" r="11" fill="#FFE3C6"/><circle cx="152" cy="53" r="11" fill="#FFE3C6"/>
    <path d="M100 36C146 36 170 68 170 108 170 150 140 174 100 174S30 150 30 108C30 68 54 36 100 36Z" fill="#F79A3E"/>
    <g fill="none" stroke="#3B2A22" stroke-width="8" stroke-linecap="round"><path d="M100 38V62M80 42 84 60M120 42 116 60M32 98 52 102M32 122 52 120M168 98 148 102M168 122 148 120"/></g>
    <path d="M100 118C124 112 140 126 138 144 136 162 118 170 100 170S64 162 62 144C60 126 76 112 100 118Z" fill="#FFF6EA"/>${eyes(74, 126, 98)}${cheeks(62, 138, 126, '#FF8E6E')}<path d="M89 122H111L100 133Z" fill="#E8667A"/>${muzzle(133)}`) },

  unicorn: { name: 'Unicórnio', back: '#E2DBF7', art: svg(`
    <path d="M100 2 114 56H86Z" fill="#FFCE1F" stroke="#FFCE1F" stroke-width="5" stroke-linejoin="round"/><path d="M92 30 111 38M89 42 113 51" stroke="#E09A12" stroke-width="4"/>
    <path d="M56 74 48 34Q50 26 58 30L86 54ZM144 74 152 34Q150 26 142 30L114 54Z" fill="#FFFDF8"/><path d="M62 64 58 44 74 56ZM138 64 142 44 126 56Z" fill="#F9B6C4"/>
    <path d="M100 48C140 48 160 76 160 108 160 128 152 138 148 150 142 170 122 180 100 180S58 170 52 150C48 138 40 128 40 108 40 76 60 48 100 48Z" fill="#FFFDF8"/>
    <path d="M100 46C124 44 126 74 104 84 98 72 84 70 76 82 70 62 82 46 100 46Z" fill="#F277A8"/><path d="M76 50C52 48 34 70 38 96 40 112 30 118 24 128 46 132 58 112 56 92 56 78 64 72 76 70Z" fill="#9B7BE6"/><path d="M124 50C148 48 166 70 162 96 160 112 170 118 176 128 154 132 142 112 144 92 144 78 136 72 124 70Z" fill="#5CC9EA"/>
    ${eyes(76, 124, 110)}${cheeks(62, 138, 132, '#F9A3BC')}<ellipse cx="100" cy="152" rx="32" ry="20" fill="#FBDCE6"/><circle cx="90" cy="148" r="3.500" fill="#C9757E"/><circle cx="110" cy="148" r="3.500" fill="#C9757E"/>${stroke('M90 159Q100 166 110 159', INK, 4.5)}`) },

  hedgehog: { name: 'Ouriço', back: '#F9E0C2', art: svg(`
    <path d="M100 24 114 38 130 28 138 46 156 42 158 62 176 66 172 86 188 98 176 112 186 130 168 138 170 158 150 158 142 174 124 166 100 178 76 166 58 174 50 158 30 158 32 138 14 130 24 112 12 98 28 86 24 66 42 62 44 42 62 46 70 28 86 38Z" fill="#7A5238" stroke="#7A5238" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="54" cy="76" r="13" fill="#D9A47E"/><circle cx="146" cy="76" r="13" fill="#D9A47E"/><path d="M100 84C108 64 148 66 148 104 148 144 128 166 100 166S52 144 52 104C52 66 92 64 100 84Z" fill="#F6DDBF"/>
    ${eyes(78, 122, 106)}${cheeks(66, 134, 130, '#F0906A')}<circle cx="100" cy="126" r="9" fill="${INK}"/>${stroke('M88 142Q100 153 112 142')}`) },

  mouse: { name: 'Rato', back: '#D3EBDD', art: svg(`
    <circle cx="44" cy="58" r="37" fill="#A9A4B8"/><circle cx="156" cy="58" r="37" fill="#A9A4B8"/><circle cx="44" cy="59" r="22" fill="#F9C3CF"/><circle cx="156" cy="59" r="22" fill="#F9C3CF"/>
    <path d="M100 56C140 56 160 84 160 114 160 150 134 174 100 174S40 150 40 114C40 84 60 56 100 56Z" fill="#C3BFCF"/>${eyes(76, 124, 110)}${cheeks(60, 140, 134, '#F29AB0')}
    <path d="M48 124H26M50 138 30 146M152 124H174M150 138 170 146" stroke="#8D889C" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="130" r="8" fill="#EE7F97"/>${muzzle(138)}`) },

  cow: { name: 'Vaca', back: '#CDE7BF', art: ART.cow },
  sheep: { name: 'Ovelha', back: '#C9E6F7', art: ART.sheep },
  duck: { name: 'Pato', back: '#D9EEF9', art: ART.duck },
};
