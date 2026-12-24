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

  bread: svg(`
    <path d="M30 96 C14 92 12 58 40 54 C48 36 76 34 86 44 C100 32 128 34 136 48 C160 40 184 62 176 84 C174 92 170 96 166 97 L164 158 Q163 168 152 168 L48 168 Q37 168 36 158Z" fill="#C97C33"/>
    <path d="M42 92 C28 86 28 66 46 65 C54 48 76 48 88 56 C100 46 122 47 132 59 C150 54 168 66 164 82 C163 88 158 91 154 92 L152 150 Q152 157 145 157 L56 157 Q48 157 48 150Z" fill="#F4C67E"/>
    ${eyes(82, 118, 106)}
    <circle cx="68" cy="120" r="8" fill="#EE9557" opacity=".7"/><circle cx="132" cy="120" r="8" fill="#EE9557" opacity=".7"/>
    ${smile(100, 121)}`),

  bus: svg(`
    <rect x="14" y="46" width="172" height="106" rx="24" fill="#E5383B"/>
    <path d="M14 116 H186 V130 Q186 152 164 152 H36 Q14 152 14 130Z" fill="#B7222C"/>
    <rect x="28" y="62" width="40" height="38" rx="9" fill="#D5F0FB"/><rect x="78" y="62" width="40" height="38" rx="9" fill="#D5F0FB"/>
    <path d="M128 71 Q128 62 137 62 H158 Q174 62 174 78 V100 H128Z" fill="#D5F0FB"/>
    <circle cx="48" cy="86" r="11" fill="#F9C9A0"/><path d="M37 84 C37 70 59 70 59 84 C52 79 44 79 37 84Z" fill="#6B4027"/>
    <circle cx="98" cy="86" r="11" fill="#D99A6C"/><path d="M87 84 C87 70 109 70 109 84 C102 79 94 79 87 84Z" fill="#3B2A22"/>
    <circle cx="176" cy="122" r="7" fill="#FFE08A"/>
    <circle cx="54" cy="152" r="21" fill="${INK}"/><circle cx="54" cy="152" r="9" fill="#E9DCC6"/>
    <circle cx="144" cy="152" r="21" fill="${INK}"/><circle cx="144" cy="152" r="9" fill="#E9DCC6"/>`),

  sun: svg(`
    <g fill="#F78321">${[0, 30, 60, 90, 120, 150].map((a) => `<rect x="91" y="8" width="18" height="184" rx="9" transform="rotate(${a} 100 100)"/>`).join('')}</g>
    <circle cx="100" cy="100" r="58" fill="#FFCE1F"/>
    ${eyes(82, 118, 94, 6.5)}
    <circle cx="67" cy="110" r="9" fill="#FF9E5E" opacity=".8"/><circle cx="133" cy="110" r="9" fill="#FF9E5E" opacity=".8"/>
    ${smile(100, 110)}`),

  boat: svg(`
    <rect x="95" y="22" width="8" height="106" rx="4" fill="#8A5433"/>
    <path d="M108 30 C148 54 162 86 164 112 H108Z" fill="#FFFDF8"/><path d="M90 46 C64 66 52 90 48 112 H90Z" fill="#FFCE1F"/>
    <path d="M22 124 H178 C172 156 150 172 128 172 H72 C50 172 28 156 22 124Z" fill="#E5383B"/>
    <path d="M22 124 H178 L175 136 H25Z" fill="#B7222C"/>
    <path d="M8 164 Q26 150 44 164 T80 164 T116 164 T152 164 T192 164 L192 180 Q192 192 180 192 L20 192 Q8 192 8 180Z" fill="#5BBCE4"/>
    <path d="M30 180 Q40 172 50 180 M92 182 Q102 174 112 182 M148 179 Q158 171 168 179" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`),

  santa: svg(`
    <path d="M38 96 C32 150 62 188 100 188 C138 188 168 150 162 96Z" fill="#fff"/>
    <path d="M52 92 C50 128 72 146 100 146 C128 146 150 128 148 92Z" fill="#F9C9A0"/>
    <path d="M44 84 C46 40 82 14 118 18 C150 22 172 44 176 72 C162 58 150 56 142 60 C150 68 154 76 156 84Z" fill="#D92F3A"/>
    <circle cx="176" cy="82" r="14" fill="#fff"/>
    <rect x="34" y="74" width="132" height="26" rx="13" fill="#fff"/>
    <path d="M100 126 C84 114 60 124 58 140 C74 146 90 142 100 132 C110 142 126 146 142 140 C140 124 116 114 100 126Z" fill="#fff"/>
    ${eyes(80, 120, 113)}
    <circle cx="100" cy="123" r="8" fill="#EE8A6E"/>
    <circle cx="66" cy="126" r="7" fill="#F29A86" opacity=".7"/><circle cx="134" cy="126" r="7" fill="#F29A86" opacity=".7"/>
    <path d="M91 149 Q100 158 109 149" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`),

  sheep: svg(`
    <rect x="62" y="146" width="15" height="38" rx="7" fill="#5E4A3E"/><rect x="123" y="146" width="15" height="38" rx="7" fill="#5E4A3E"/>
    <g fill="#FFFDF8"><circle cx="58" cy="106" r="30"/><circle cx="142" cy="106" r="30"/><circle cx="66" cy="136" r="28"/><circle cx="134" cy="136" r="28"/><circle cx="100" cy="142" r="32"/><circle cx="76" cy="72" r="28"/><circle cx="124" cy="72" r="28"/><circle cx="100" cy="60" r="28"/><circle cx="100" cy="104" r="42"/></g>
    <path d="M62 84 C46 78 34 86 32 98 C46 104 58 100 66 94Z" fill="#5E4A3E"/><path d="M138 84 C154 78 166 86 168 98 C154 104 142 100 134 94Z" fill="#5E4A3E"/>
    <path d="M100 66 C124 66 134 82 132 102 C130 122 116 134 100 134 C84 134 70 122 68 102 C66 82 76 66 100 66Z" fill="#7A6152"/>
    <circle cx="86" cy="98" r="8" fill="#fff"/><circle cx="114" cy="98" r="8" fill="#fff"/><circle cx="87" cy="99" r="4.500" fill="${INK}"/><circle cx="113" cy="99" r="4.500" fill="${INK}"/>
    <path d="M91 116 Q100 124 109 116" fill="none" stroke="#FFFDF8" stroke-width="4.500" stroke-linecap="round"/>`),

  angel: svg(`
    <ellipse cx="100" cy="24" rx="28" ry="9" fill="none" stroke="#F6B92B" stroke-width="7"/>
    <path d="M78 112 C46 78 14 84 12 104 C10 124 22 130 28 130 C26 144 50 152 78 136Z" fill="#fff"/>
    <path d="M122 112 C154 78 186 84 188 104 C190 124 178 130 172 130 C174 144 150 152 122 136Z" fill="#fff"/>
    <path d="M100 96 C122 96 130 112 136 138 L148 180 Q150 188 141 188 H59 Q50 188 52 180 L64 138 C70 112 78 96 100 96Z" fill="#8EC5F0"/>
    <path d="M53 174 L147 174 L148 180 Q150 188 141 188 H59 Q50 188 52 180Z" fill="#F6B92B"/>
    <circle cx="100" cy="72" r="34" fill="#F9C9A0"/>
    <path d="M66 74 C62 44 82 34 100 34 C118 34 138 44 134 74 C128 60 116 54 104 54 C88 54 74 60 66 74Z" fill="#C97C33"/>
    ${eyes(88, 112, 76, 5)}
    <circle cx="78" cy="87" r="6" fill="#F29A86" opacity=".7"/><circle cx="122" cy="87" r="6" fill="#F29A86" opacity=".7"/>
    ${smile(100, 88, 9)}`),

  tree: svg(`
    <rect x="86" y="158" width="28" height="30" rx="6" fill="#8A5433"/>
    <path d="M100 82 L164 154 Q170 164 158 164 H42 Q30 164 36 154Z" fill="#2C8A44"/>
    <path d="M100 52 L150 114 Q156 123 145 123 H55 Q44 123 50 114Z" fill="#3DAA4F"/>
    <path d="M100 24 L135 72 Q140 80 130 80 H70 Q60 80 65 72Z" fill="#55BF66"/>
    <path d="M100 4 L107 19 L123 21 L111 32 L114 48 L100 40 L86 48 L89 32 L77 21 L93 19Z" fill="#FFCE1F"/>
    <circle cx="84" cy="70" r="7" fill="#E5383B"/><circle cx="70" cy="110" r="7" fill="#4CC3EE"/><circle cx="132" cy="108" r="7" fill="#F277A8"/><circle cx="58" cy="150" r="8" fill="#FFCE1F"/><circle cx="142" cy="150" r="8" fill="#E5383B"/>
    ${eyes(84, 116, 134, 5.5)}${smile(100, 144, 10)}`),

  rainbow: svg(`
    <g fill="none" stroke-width="15"><path d="M22 150 A78 78 0 0 1 178 150" stroke="#E5383B"/><path d="M37 150 A63 63 0 0 1 163 150" stroke="#F78321"/><path d="M52 150 A48 48 0 0 1 148 150" stroke="#FFCE1F"/><path d="M67 150 A33 33 0 0 1 133 150" stroke="#3DAA4F"/><path d="M82 150 A18 18 0 0 1 118 150" stroke="#4CC3EE"/></g>
    <path d="M12 166 C2 150 18 134 34 140 C40 122 68 124 72 142 C88 140 92 164 76 168 H20 C16 168 14 168 12 166Z" fill="#fff"/>
    <path d="M124 166 C114 150 130 134 146 140 C152 122 180 124 184 142 C200 140 204 164 188 168 H132 C128 168 126 168 124 166Z" fill="#fff"/>
    ${eyes(38, 58, 150, 4.5)}<path d="M43 157 Q48 162 53 157" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`),

  trumpet: svg(`
    <g transform="rotate(-18 100 100)">
      <path d="M52 126 H112 Q132 126 132 108 Q132 92 112 92" fill="none" stroke="#DB9A14" stroke-width="13" stroke-linecap="round"/>
      <path d="M52 126 Q34 126 34 109 Q34 92 52 92" fill="none" stroke="#DB9A14" stroke-width="13" stroke-linecap="round"/>
      <rect x="4" y="82" width="140" height="20" rx="8" fill="#F6B92B"/>
      <path d="M138 80 C158 78 170 64 178 48 Q186 44 188 54 V130 Q186 140 178 136 C170 120 158 106 138 104Z" fill="#F6B92B"/>
      <ellipse cx="183" cy="92" rx="8" ry="44" fill="#FFE08A"/>
      <rect x="0" y="76" width="11" height="32" rx="5" fill="#DB9A14"/>
      <g fill="#FFE08A"><rect x="64" y="60" width="13" height="50" rx="5"/><rect x="84" y="60" width="13" height="50" rx="5"/><rect x="104" y="60" width="13" height="50" rx="5"/></g>
      <g fill="#DB9A14"><rect x="61" y="52" width="19" height="11" rx="5"/><rect x="81" y="52" width="19" height="11" rx="5"/><rect x="101" y="52" width="19" height="11" rx="5"/></g>
    </g>
    <path d="M160 160 V184 M160 160 L178 155 V178" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="154" cy="184" rx="8" ry="6" fill="${INK}"/><ellipse cx="172" cy="179" rx="8" ry="6" fill="${INK}"/>`),

  moon: svg(`
    <path d="M124 20 C76 16 36 52 36 100 C36 148 76 184 124 180 C144 178 158 168 166 156 C124 160 96 134 96 100 C96 66 122 42 160 44 C150 30 138 22 124 20Z" fill="#FFE08A"/>
    <path d="M56 98 Q63 105 70 98 M84 104 Q90 110 96 105" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>
    <circle cx="58" cy="116" r="8" fill="#F6A85B" opacity=".7"/>
    <path d="M70 124 Q79 132 89 126" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>
    <g fill="#FFE99A"><circle cx="140" cy="84" r="7"/><circle cx="172" cy="112" r="5"/><circle cx="146" cy="128" r="4"/><circle cx="182" cy="72" r="4"/></g>`),

  heart: svg(`
    <path d="M100 172 C40 132 20 100 24 70 C28 40 64 26 88 44 C94 48 98 54 100 60 C102 54 106 48 112 44 C136 26 172 40 176 70 C180 100 160 132 100 172Z" fill="#F0588F"/>
    <path d="M44 76 C44 60 54 52 66 52" fill="none" stroke="#FFB3D0" stroke-width="9" stroke-linecap="round"/>
    ${eyes(80, 120, 90)}
    <circle cx="65" cy="104" r="8" fill="#FF9CC0"/><circle cx="135" cy="104" r="8" fill="#FF9CC0"/>
    ${smile(100, 106)}`),

  shark: svg(`
    <path d="M96 40 C100 20 116 10 132 10 C128 26 130 40 138 52Z" fill="#3E8FC4"/>
    <path d="M170 96 C182 84 190 66 192 52 C178 58 166 68 160 80 C166 104 172 118 190 132 C192 118 184 104 170 96Z" fill="#3E8FC4"/>
    <path d="M10 104 C14 62 58 36 100 38 C140 40 166 66 172 96 C164 132 130 156 92 156 C50 156 14 138 10 104Z" fill="#5BAEE0"/>
    <path d="M12 116 C40 128 90 130 150 126 C136 146 114 156 92 156 C54 156 20 142 12 116Z" fill="#F2FAFF"/>
    <path d="M108 122 C116 142 112 160 98 174 C90 160 88 140 92 124Z" fill="#3E8FC4"/>
    <circle cx="52" cy="84" r="8" fill="${INK}"/><circle cx="55" cy="81" r="2.700" fill="#fff"/>
    <circle cx="66" cy="102" r="8" fill="#F29AB0" opacity=".7"/>
    <path d="M22 110 Q38 126 58 116" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>
    <path d="M96 80 V98 M108 78 V98" stroke="#3E8FC4" stroke-width="5" stroke-linecap="round"/>`),

  hat: svg(`
    <path d="M52 40 Q52 26 66 26 H134 Q148 26 148 40 V140 H52Z" fill="#3E3551"/>
    <path d="M52 40 Q52 26 66 26 H84 V140 H52Z" fill="#544770"/>
    <rect x="52" y="112" width="96" height="26" fill="#E5383B"/>
    <ellipse cx="100" cy="148" rx="82" ry="22" fill="#3E3551"/><ellipse cx="100" cy="142" rx="82" ry="20" fill="#544770"/>
    <path d="M52 128 H148 V138 C136 146 64 146 52 138Z" fill="#B7222C"/>
    <path d="M100 100 L106 113 L120 115 L110 125 L112 139 L100 132 L88 139 L90 125 L80 115 L94 113Z" fill="#FFCE1F"/>
    <circle cx="84" cy="72" r="8" fill="#fff"/><circle cx="116" cy="72" r="8" fill="#fff"/><circle cx="85" cy="73" r="4.500" fill="${INK}"/><circle cx="117" cy="73" r="4.500" fill="${INK}"/>
    <path d="M89 88 Q100 99 111 88" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/>`),

  flower: svg(`
    <path d="M100 116 C96 146 98 168 100 192" fill="none" stroke="#3DAA4F" stroke-width="10" stroke-linecap="round"/>
    <path d="M100 168 C74 168 58 154 54 136 C78 134 96 146 100 168Z" fill="#55BF66"/><path d="M100 178 C124 176 140 164 144 146 C122 146 104 156 100 178Z" fill="#3DAA4F"/>
    <g fill="#F277A8">${[0, 60, 120, 180, 240, 300].map((r) => `<ellipse cx="100" cy="40" rx="23" ry="32" transform="rotate(${r} 100 80)"/>`).join('')}</g>
    <circle cx="100" cy="80" r="33" fill="#FFCE1F"/>
    ${eyes(89, 111, 76, 5)}
    <circle cx="79" cy="87" r="5.500" fill="#FF9E5E" opacity=".8"/><circle cx="121" cy="87" r="5.500" fill="#FF9E5E" opacity=".8"/>
    ${smile(100, 87, 9)}`),

  banjo: svg(`
    <g transform="rotate(28 100 100)">
      <rect x="91" y="-6" width="18" height="100" rx="5" fill="#8A5433"/><rect x="84" y="-20" width="32" height="26" rx="7" fill="#6B4027"/>
      <circle cx="80" cy="-13" r="5" fill="#F2C14E"/><circle cx="80" cy="0" r="5" fill="#F2C14E"/><circle cx="120" cy="-13" r="5" fill="#F2C14E"/><circle cx="120" cy="0" r="5" fill="#F2C14E"/>
      <circle cx="100" cy="132" r="56" fill="#C97C33"/><circle cx="100" cy="132" r="45" fill="#FFF3DC"/>
      <path d="M95 6 V156 M100 6 V156 M105 6 V156" stroke="#B9A98F" stroke-width="1.800"/><rect x="84" y="154" width="32" height="7" rx="3.500" fill="#8A5433"/>
      ${eyes(80, 120, 122, 6)}
      <circle cx="70" cy="135" r="6.500" fill="#FF9E7A" opacity=".7"/><circle cx="130" cy="135" r="6.500" fill="#FF9E7A" opacity=".7"/>
      ${smile(100, 133, 11)}
    </g>`),

  bird: svg(`
    <path d="M18 158 C62 146 138 146 186 158" fill="none" stroke="#8A5433" stroke-width="11" stroke-linecap="round"/><path d="M158 150 C166 134 182 132 190 136 C186 150 172 156 158 150Z" fill="#55BF66"/>
    <path d="M150 104 L190 82 L184 122Z" fill="#D9582B"/>
    <path d="M100 40 C140 40 164 70 162 102 C160 134 134 152 102 152 C68 152 42 130 42 96 C42 62 66 40 100 40Z" fill="#F4803E"/>
    <path d="M80 86 C104 84 118 104 114 126 C110 142 96 150 84 150 C62 144 46 128 43 106 C52 94 66 86 80 86Z" fill="#FFE3C2"/>
    <path d="M112 92 C136 84 156 96 158 116 C146 130 122 130 114 116 C110 108 109 100 112 92Z" fill="#D9582B"/>
    <path d="M46 76 L16 84 L44 96Z" fill="#FFCE1F"/>
    <circle cx="72" cy="74" r="7" fill="${INK}"/><circle cx="74.500" cy="71.500" r="2.400" fill="#fff"/>
    <path d="M86 150 V164 M108 151 V165" stroke="#C77F12" stroke-width="6" stroke-linecap="round"/>
    <path d="M22 60 V34 L40 29 V55" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="17" cy="60" rx="7" ry="5" fill="${INK}"/><ellipse cx="35" cy="55" rx="7" ry="5" fill="${INK}"/>`),

  blocks: svg(`
    <rect x="24" y="106" width="72" height="72" rx="12" fill="#4CC3EE"/><rect x="104" y="106" width="72" height="72" rx="12" fill="#3DAA4F"/><rect x="64" y="26" width="72" height="72" rx="12" fill="#FFCE1F"/>
    <g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5"><rect x="33" y="115" width="54" height="54" rx="7"/><rect x="113" y="115" width="54" height="54" rx="7"/><rect x="73" y="35" width="54" height="54" rx="7"/></g>
    ${eyes(89, 111, 58, 5)}${smile(100, 69, 9)}
    <path d="M60 128 L65 138 L76 139 L68 147 L70 158 L60 152 L50 158 L52 147 L44 139 L55 138Z" fill="#fff"/>
    <path d="M140 160 C122 148 122 130 134 130 C138 130 140 134 140 136 C140 134 142 130 146 130 C158 130 158 148 140 160Z" fill="#fff"/>`),

  mountain: svg(`
    <circle cx="156" cy="46" r="22" fill="#FFCE1F"/>
    <path d="M116 172 L152 92 Q158 82 165 92 L196 160 Q200 172 188 172Z" fill="#7FA7C9"/>
    <path d="M10 160 L84 32 Q92 20 100 32 L168 158 Q174 172 160 172 H20 Q4 172 10 160Z" fill="#5F8DB5"/>
    <path d="M62 70 L84 32 Q92 20 100 32 L121 71 L108 82 L98 70 L86 84 L76 72Z" fill="#fff"/>
    ${eyes(76, 108, 114, 6.5)}
    <circle cx="62" cy="129" r="8" fill="#F2A9B8" opacity=".7"/><circle cx="122" cy="129" r="8" fill="#F2A9B8" opacity=".7"/>
    ${smile(92, 128)}`),

  train: svg(`
    <rect x="96" y="44" width="76" height="86" rx="12" fill="#E5383B"/><rect x="88" y="34" width="92" height="17" rx="8" fill="#B7222C"/><rect x="110" y="62" width="48" height="34" rx="8" fill="#D5F0FB"/>
    <path d="M24 92Q24 80 36 80H100V130H24Z" fill="#4CC3EE"/><rect x="40" y="48" width="22" height="34" rx="5" fill="#2F86B8"/><rect x="34" y="40" width="34" height="14" rx="7" fill="#2F86B8"/>
    <circle cx="26" cy="30" r="10" fill="#fff"/><circle cx="44" cy="18" r="13" fill="#fff"/><circle cx="66" cy="22" r="9" fill="#fff"/>
    ${eyes(44, 74, 100, 6)}${smile(59, 109, 9)}<path d="M14 130H178Q186 130 186 138V146H14Z" fill="#FFCE1F"/><path d="M4 156 24 130V156Z" fill="#E09A12"/>
    <circle cx="46" cy="156" r="19" fill="${INK}"/><circle cx="46" cy="156" r="8" fill="#E9DCC6"/><circle cx="92" cy="156" r="19" fill="${INK}"/><circle cx="92" cy="156" r="8" fill="#E9DCC6"/><circle cx="148" cy="152" r="24" fill="${INK}"/><circle cx="148" cy="152" r="10" fill="#E9DCC6"/>`),

  car: svg(`
    <path d="M46 96 60 60Q64 50 76 50H124Q136 50 142 60L158 96Z" fill="#D9601F"/><path d="M62 92 72 66Q74 62 80 62H96V92ZM104 62H120Q126 62 130 68L140 92H104Z" fill="#D5F0FB"/>
    <path d="M14 108Q14 90 32 90H168Q188 92 188 114V132Q188 140 180 140H22Q14 140 14 132Z" fill="#F78321"/><path d="M14 122H188V132Q188 140 180 140H22Q14 140 14 132Z" fill="#D9601F"/>
    <circle cx="180" cy="108" r="7" fill="#FFE08A"/>${eyes(84, 114, 104, 5.500)}${smile(99, 111, 8)}
    <circle cx="56" cy="142" r="22" fill="${INK}"/><circle cx="56" cy="142" r="9" fill="#E9DCC6"/><circle cx="146" cy="142" r="22" fill="${INK}"/><circle cx="146" cy="142" r="9" fill="#E9DCC6"/>`),

  rocket: svg(`
    <g transform="rotate(28 100 100)"><path d="M84 156Q76 178 100 198 124 178 116 156Z" fill="#FFCE1F"/><path d="M91 156Q88 170 100 182 112 170 109 156Z" fill="#F78321"/>
    <path d="M66 104C44 112 40 132 42 152L72 140ZM134 104C156 112 160 132 158 152L128 140Z" fill="#E5383B"/>
    <path d="M100 4C130 28 140 64 138 100 137 126 130 146 124 158H76C70 146 63 126 62 100 60 64 70 28 100 4Z" fill="#FFFDF8"/><path d="M100 4C116 17 127 33 132 52H68C73 33 84 17 100 4Z" fill="#E5383B"/>
    <circle cx="100" cy="92" r="29" fill="#4CC3EE"/><circle cx="100" cy="92" r="22" fill="#D5F0FB"/>${eyes(92, 108, 89, 4.500)}${smile(100, 95, 6)}</g>
    <g fill="#FFE08A"><circle cx="28" cy="44" r="6"/><circle cx="176" cy="150" r="5"/><circle cx="44" cy="16" r="4"/></g>`),

  plane: svg(`
    <path d="M150 74 176 40Q182 34 188 40L184 92Z" fill="#2F86B8"/><path d="M18 104C18 82 44 70 84 70H168Q186 74 186 92 184 120 150 128H60C34 128 18 120 18 104Z" fill="#4CC3EE"/>
    <path d="M84 104H134L104 158Q100 164 92 162L78 158Z" fill="#2F86B8"/><path d="M34 82Q48 72 66 72V92H28Q30 86 34 82Z" fill="#D5F0FB"/><g fill="#fff"><circle cx="98" cy="88" r="7"/><circle cx="122" cy="88" r="7"/><circle cx="146" cy="88" r="7"/></g>
    ${eyes(36, 58, 104, 5)}${smile(47, 111, 7)}
    <path d="M14 166C6 154 20 144 32 150 38 138 58 142 60 156 72 156 74 170 62 172H22Q16 172 14 166ZM140 30C134 20 146 12 156 18 162 8 178 12 178 24 188 26 188 36 178 36H148Q142 36 140 30Z" fill="#fff"/>`),

  butterfly: svg(`
    <path d="M96 96C70 30 20 26 16 62 12 96 46 112 94 106ZM104 96C130 30 180 26 184 62 188 96 154 112 106 106Z" fill="#7B3FA8"/><path d="M96 104C56 104 28 124 38 150 48 176 84 164 98 116ZM104 104C144 104 172 124 162 150 152 176 116 164 102 116Z" fill="#F277A8"/>
    <g fill="#C79BE8"><circle cx="48" cy="68" r="15"/><circle cx="152" cy="68" r="15"/></g><g fill="#FFD0E2"><circle cx="62" cy="138" r="11"/><circle cx="138" cy="138" r="11"/></g>
    <path d="M96 58Q88 34 74 30M104 58Q112 34 126 30" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="73" cy="30" r="5" fill="${INK}"/><circle cx="127" cy="30" r="5" fill="${INK}"/>
    <rect x="86" y="82" width="28" height="90" rx="14" fill="#FFB23E"/><circle cx="100" cy="76" r="24" fill="#FFC95E"/>${eyes(91, 109, 74, 5)}${smile(100, 81, 7)}`),

  ladybug: svg(`
    <path d="M84 36Q74 14 58 14M116 36Q126 14 142 14" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="57" cy="14" r="6" fill="${INK}"/><circle cx="143" cy="14" r="6" fill="${INK}"/>
    <path d="M34 110 14 100M30 138 10 142M166 110 186 100M170 138 190 142" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <path d="M100 26C130 26 146 46 146 72H54C54 46 70 26 100 26Z" fill="#4A3A3A"/><circle cx="80" cy="54" r="12" fill="#fff"/><circle cx="120" cy="54" r="12" fill="#fff"/>${eyes(81, 119, 55, 6)}
    <path d="M100 62C146 62 172 92 172 126 172 162 140 184 100 184S28 162 28 126C28 92 54 62 100 62Z" fill="#E5383B"/><path d="M100 62V184" stroke="#4A3A3A" stroke-width="7"/><g fill="#4A3A3A"><circle cx="66" cy="98" r="13"/><circle cx="134" cy="98" r="13"/><circle cx="56" cy="138" r="12"/><circle cx="144" cy="138" r="12"/><circle cx="82" cy="160" r="9"/><circle cx="118" cy="160" r="9"/></g>`),

  fish: svg(`
    <path d="M138 100C160 62 184 56 190 62 180 84 180 116 190 138 184 144 160 138 138 100Z" fill="#D9601F"/><path d="M76 54Q96 26 126 34 122 50 128 62Z" fill="#D9601F"/>
    <path d="M12 104C22 68 58 48 94 50 128 52 150 76 156 100 150 128 126 152 92 154 56 156 22 138 12 104Z" fill="#F98B37"/><path d="M92 51C84 82 84 124 92 154 104 154 114 150 122 145 114 118 114 84 124 58 114 53 104 51 92 51Z" fill="#fff"/><path d="M96 108Q118 104 122 120 114 134 98 128Z" fill="#D9601F"/>
    <circle cx="50" cy="90" r="9" fill="${INK}"/><circle cx="53" cy="87" r="3" fill="#fff"/><circle cx="58" cy="114" r="8" fill="#FF6A4D" opacity=".6"/><path d="M20 114Q32 126 46 118" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>
    <g fill="none" stroke="#8ED1EE" stroke-width="5"><circle cx="24" cy="52" r="8"/><circle cx="42" cy="28" r="5"/></g>`),

  dino: svg(`
    <g fill="#F78321"><path d="M104 30 116 14 122 34ZM124 40 142 30 140 52ZM138 62 158 58 150 80ZM148 92 168 94 156 110Z"/></g>
    <path d="M58 24C90 16 122 28 130 58 138 86 146 104 160 118 172 130 188 130 194 126 192 150 172 164 148 160V176Q148 186 138 186H124Q116 186 116 178V166H96V178Q96 186 88 186H74Q64 186 64 176V146C58 130 62 112 74 98 50 102 22 92 20 68 18 44 34 28 58 24Z" fill="#55BF66"/>
    <path d="M74 98C62 112 58 130 64 146V160H112C122 140 118 108 100 92 92 96 84 98 74 98Z" fill="#CDEFC4"/><path d="M66 118Q48 120 46 132" fill="none" stroke="#3D9C50" stroke-width="11" stroke-linecap="round"/>
    <circle cx="66" cy="50" r="8" fill="${INK}"/><circle cx="69" cy="47" r="2.700" fill="#fff"/><circle cx="76" cy="70" r="9" fill="#F29AB0" opacity=".7"/><circle cx="28" cy="56" r="3" fill="#3D9C50"/><path d="M26 74Q42 86 62 78" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>`),

  strawberry: svg(`
    <path d="M100 188C52 170 24 122 30 84 36 56 70 52 100 62 130 52 164 56 170 84 176 122 148 170 100 188Z" fill="#E5383B"/><path d="M100 66C76 74 52 68 44 50 60 48 70 42 78 34 86 40 94 42 100 40 106 42 114 40 122 34 130 42 140 48 156 50 148 68 124 74 100 66Z" fill="#3DAA4F"/><path d="M100 44Q98 24 110 12" fill="none" stroke="#3DAA4F" stroke-width="9" stroke-linecap="round"/>
    <g fill="#FFD9A0"><ellipse cx="58" cy="92" rx="3" ry="5"/><ellipse cx="142" cy="92" rx="3" ry="5"/><ellipse cx="100" cy="88" rx="3" ry="5"/><ellipse cx="66" cy="140" rx="3" ry="5"/><ellipse cx="134" cy="140" rx="3" ry="5"/><ellipse cx="100" cy="160" rx="3" ry="5"/></g>
    ${eyes(82, 118, 110)}<circle cx="68" cy="124" r="8" fill="#FF8A84"/><circle cx="132" cy="124" r="8" fill="#FF8A84"/>${smile(100, 124)}`),

  icecream: svg(`
    <path d="M58 108H142L106 190Q100 198 94 190Z" fill="#E8A95B"/><path d="M72 110 112 176M100 110 122 146M128 110 88 176M100 110 78 146" stroke="#C97C33" stroke-width="4"/>
    <circle cx="66" cy="82" r="34" fill="#F9B6CF"/><circle cx="134" cy="82" r="34" fill="#A9DDF2"/><circle cx="100" cy="54" r="40" fill="#FFF3D6"/><path d="M34 98Q42 114 56 106 66 120 80 108 92 120 104 108 118 120 130 106 146 116 166 98 160 110 142 116H58Q40 112 34 98Z" fill="#F4A3C1"/>
    <circle cx="108" cy="12" r="10" fill="#E5383B"/>${eyes(86, 114, 52, 6)}<circle cx="74" cy="65" r="7" fill="#FF9E7A" opacity=".7"/><circle cx="126" cy="65" r="7" fill="#FF9E7A" opacity=".7"/>${smile(100, 63, 9)}`),

  cake: svg(`
    <rect x="93" y="28" width="14" height="38" rx="4" fill="#4CC3EE"/><path d="M93 40 107 34M93 54 107 48" stroke="#fff" stroke-width="4"/><path d="M100 4C110 14 110 26 100 28 90 26 90 14 100 4Z" fill="#F98B37"/>
    <rect x="46" y="62" width="108" height="52" rx="14" fill="#FBE3C0"/><path d="M46 76Q46 60 62 60H138Q154 60 154 76V82Q146 94 136 84 126 98 116 84 108 96 100 84 92 96 84 84 74 98 64 84 54 94 46 82Z" fill="#F277A8"/>
    <rect x="24" y="106" width="152" height="66" rx="16" fill="#FFF3D6"/><path d="M24 122Q24 104 42 104H158Q176 104 176 122V126Q166 140 154 126 142 142 130 126 118 142 106 126 92 142 80 126 68 142 56 126 40 142 24 126Z" fill="#F9A0C2"/>
    ${eyes(82, 118, 146, 5.500)}${smile(100, 153, 8)}<ellipse cx="100" cy="178" rx="90" ry="9" fill="#DDD0F2"/>`),

  bridge: svg(`
    <path d="M14 118Q42 104 56 62M186 118Q158 104 144 62" fill="none" stroke="#2F86B8" stroke-width="7" stroke-linecap="round"/><rect x="62" y="66" width="76" height="15" fill="#4CC3EE"/><path d="M62 81H138" stroke="#2F86B8" stroke-width="5"/>
    <path d="M40 58H74V172H40ZM126 58H160V172H126Z" fill="#F6DDB0"/><path d="M34 62 57 16 80 62ZM120 62 143 16 166 62Z" fill="#E5383B" stroke="#E5383B" stroke-width="7" stroke-linejoin="round"/>
    <path d="M50 98V86Q50 78 57 78T64 86V98ZM136 98V86Q136 78 143 78T150 86V98Z" fill="#8A5433"/>
    <rect x="6" y="108" width="188" height="38" rx="12" fill="#E0A25C"/><path d="M16 108H184Q192 108 193 116H7Q8 108 16 108Z" fill="#C98644"/>
    <path d="M8 170 Q26 156 44 170 T80 170 T116 170 T152 170 T192 170 L192 182 Q192 193 180 193 L20 193 Q8 193 8 182Z" fill="#5BBCE4"/>
    ${eyes(84, 116, 126, 5.500)}${smile(100, 132, 8)}`),

  house: svg(`
    <rect x="132" y="34" width="22" height="42" rx="4" fill="#B7222C"/><path d="M34 92H166V170Q166 180 156 180H44Q34 180 34 170Z" fill="#FFF3D6"/><path d="M90 20Q100 12 110 20L186 88Q192 98 180 98H20Q8 98 14 88Z" fill="#E5383B"/>
    <path d="M82 180V150Q82 134 100 134T118 150V180Z" fill="#8A5433"/><circle cx="110" cy="160" r="3" fill="#FFCE1F"/><rect x="48" y="108" width="28" height="26" rx="6" fill="#8ED1EE"/><rect x="124" y="108" width="28" height="26" rx="6" fill="#8ED1EE"/><path d="M62 108V134M48 121H76M138 108V134M124 121H152" stroke="#fff" stroke-width="4"/>
    ${eyes(86, 114, 66, 6)}${smile(100, 75, 9)}<path d="M18 180H182" stroke="#55BF66" stroke-width="11" stroke-linecap="round"/>`),

  umbrella: svg(`
    <path d="M100 96V164Q100 182 116 182T132 166" fill="none" stroke="#8A5433" stroke-width="9" stroke-linecap="round"/><path d="M100 14V28" stroke="#8A5433" stroke-width="8" stroke-linecap="round"/>
    <path d="M100 24C148 24 182 58 184 100 172 88 156 88 142 100 130 88 112 88 100 100 88 88 70 88 58 100 44 88 28 88 16 100 18 58 52 24 100 24Z" fill="#FFCE1F"/><path d="M100 24C76 40 60 66 58 100 70 88 88 88 100 100 112 88 130 88 142 100 140 66 124 40 100 24Z" fill="#F98B37"/>
    ${eyes(86, 114, 64, 6)}${smile(100, 73, 9)}<g fill="#4CC3EE"><path d="M36 122C44 134 44 142 36 144 28 142 28 134 36 122ZM62 146C70 158 70 166 62 168 54 166 54 158 62 146ZM162 120C170 132 170 140 162 142 154 140 154 132 162 120Z"/></g>`),

  crown: svg(`
    <path d="M24 60 58 96 100 34 142 96 176 60 164 150Q163 160 152 160H48Q37 160 36 150Z" fill="#FFCE1F" stroke="#FFCE1F" stroke-width="8" stroke-linejoin="round"/><path d="M36 142H164L162 154Q160 164 150 164H50Q40 164 38 154Z" fill="#E09A12"/>
    <circle cx="24" cy="56" r="11" fill="#E5383B"/><circle cx="100" cy="28" r="13" fill="#4CC3EE"/><circle cx="176" cy="56" r="11" fill="#E5383B"/><g fill="#fff"><circle cx="66" cy="152" r="5"/><circle cx="100" cy="153" r="5"/><circle cx="134" cy="152" r="5"/></g>
    ${eyes(82, 118, 108)}<circle cx="68" cy="122" r="8" fill="#FF9E5E" opacity=".8"/><circle cx="132" cy="122" r="8" fill="#FF9E5E" opacity=".8"/>${smile(100, 121)}`),

  ball: svg(`
    <circle cx="100" cy="100" r="82" fill="#FFFDF8"/><path d="M100 18A82 82 0 0 1 171 59C146 60 120 74 100 100 96 70 92 44 100 18Z" fill="#E5383B"/><path d="M182 102A82 82 0 0 1 140 172C142 144 128 118 100 100 128 88 158 88 182 102Z" fill="#4CC3EE"/><path d="M98 182A82 82 0 0 1 28 140C54 142 80 128 100 100 108 128 110 156 98 182Z" fill="#FFCE1F"/><path d="M18 96A82 82 0 0 1 62 27C58 56 72 82 100 100 72 112 42 110 18 96Z" fill="#3DAA4F"/>
    <circle cx="100" cy="100" r="40" fill="#FFFDF8"/>${eyes(87, 113, 95, 6)}<circle cx="76" cy="108" r="6" fill="#FF9E7A" opacity=".7"/><circle cx="124" cy="108" r="6" fill="#FF9E7A" opacity=".7"/>${smile(100, 106, 9)}`),

  drum: svg(`
    <path d="M34 26 92 62M166 26 108 62" stroke="#C98F55" stroke-width="9" stroke-linecap="round"/><circle cx="32" cy="25" r="10" fill="#8A5433"/><circle cx="168" cy="25" r="10" fill="#8A5433"/>
    <path d="M26 72H174V152Q174 180 100 180T26 152Z" fill="#E5383B"/><path d="M26 92 52 164 78 104 100 174 122 104 148 164 174 92" fill="none" stroke="#FFCE1F" stroke-width="6" stroke-linejoin="round"/><path d="M26 146Q60 166 100 166T174 146V156Q174 182 100 182T26 156Z" fill="#2456B8"/>
    <ellipse cx="100" cy="74" rx="78" ry="27" fill="#2456B8"/><ellipse cx="100" cy="70" rx="68" ry="20" fill="#FFF6E6"/>${eyes(84, 116, 66, 5.500)}${smile(100, 72, 8)}`),
};

const line = (d, w = 8) =>
  `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const icon = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const solid = (body) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${body}</svg>`;

export const ICONS = {
  songs: icon('<circle cx="6.5" cy="17.5" r="3"/><circle cx="17" cy="15.5" r="3"/><path d="M9.5 17.5V6L20 4v11.5"/>'),
  xylo: icon('<path d="M4 4v16M9.3 5.5v13M14.7 7v10M20 8.500v7" stroke-width="3.4"/>'),
  gear: icon('<circle cx="12" cy="12" r="6.2"/><circle cx="12" cy="12" r="1.6"/><path stroke-width="3.4" d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.3 1.3M16.9 16.9l1.3 1.3M18.2 5.8l-1.300 1.3M7.1 16.9l-1.3 1.3"/>'),
  play: solid('<path d="M7 4.5v15L20 12z"/>'),
  stop: solid('<rect x="5" y="5" width="14" height="14" rx="3"/>'),
  check: icon('<path d="M4.500 12.5l5 5L20 7" stroke-width="3.6"/>'),
  close: icon('<path d="M5 5l14 14M19 5L5 19" stroke-width="3"/>'),
  speaker: icon('<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5zM16.5 9a4 4 0 0 1 0 6"/>'),
  heart: solid('<path d="M12 20.500C5 16 2.500 12.300 2.500 8.800 2.500 6 4.600 3.800 7.300 3.800 9.400 3.800 11 4.900 12 6.700 13 4.900 14.600 3.800 16.700 3.800 19.400 3.800 21.500 6 21.500 8.800 21.500 12.300 19 16 12 20.500z"/>'),
  record: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="#E5383B"/></svg>',
  undo: icon('<path d="M9 6L4 11l5 5M4 11h10a5.5 5.5 0 0 1 0 11h-2" stroke-width="2.6"/>'),
  again: icon('<path d="M19.5 12a7.5 7.5 0 1 1-2.300-5.400M20 3.5V8h-4.500" stroke-width="2.8"/>'),
  plus: icon('<path d="M12 4v16M4 12h16" stroke-width="3"/>'),
  text: icon('<path d="M4 6h16M4 12h10M4 18h13"/>'),
  gift: icon('<path d="M4 11h16v9H4zM3 7.5h18V11H3zM12 7.5V20M12 7.5C9 7.5 7 6.5 7.5 4.7S11 4 12 7.5c1-3.5 4-4.6 4.5-2.8S15 7.5 12 7.5"/>'),
  slow: solid('<path d="M3 15.500a7.200 7.200 0 0 1 14.400 0z"/><circle cx="20.300" cy="12.600" r="2.500"/><path d="M17 15.500 19.500 13M5.500 16v3M14.500 16v3" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>'),
  pencil: icon('<path d="M4 20l1-4.500L16 4.500a2.100 2.100 0 0 1 3 0l.5.5a2.100 2.100 0 0 1 0 3L8.500 19z"/>'),
  trash: icon('<path d="M4 7h16M9.500 7V4.500h5V7M6 7l1 13h10l1-13M10.500 11v5.500M13.500 11v5.500" stroke-width="2.2"/>'),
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
