/* Art: scenery pieces for the kingdom and shared backgrounds */
(function () {
  const A = K.art, sh = K.shade;

  const G = (hex, kind) => K.look.fill(hex, kind);
  A.skyRect = (fill = "url(#gSky)") => `<rect x="-900" y="-1500" width="3000" height="810" fill="${fill === "url(#gSky)" ? "#2f86e6" : /Night/i.test(fill) ? "#1d1a52" : fill}" data-flat="1"/><rect x="-900" y="-700" width="3000" height="1500" fill="${fill}" data-flat="1"/>`;
  A.groundRect = (y, fill = "url(#gGrass)") => `<rect x="-900" y="${y + 990}" width="3000" height="1200" fill="${fill === "url(#gGrass)" ? "#2f9f6c" : fill}" data-flat="1"/><rect x="-900" y="${y}" width="3000" height="1000" fill="${fill}" data-flat="1"/>${fill === "url(#gGrass)" ? `<path d="M-900 ${y} Q-150 ${y - 14} 600 ${y - 2} Q1350 ${y - 14} 2100 ${y} V${y + 30} H-900Z" fill="#c8f7a0" opacity=".6" data-flat="1"/>` : ''}`;

  A.sun = () => `<g class="sun"><circle r="150" fill="url(#gWarm)"/><circle r="52" fill="url(#gSun)"/><ellipse cx="-16" cy="-26" rx="22" ry="10" fill="url(#gGloss)"/>
    <circle cx="-17" cy="-6" r="5" fill="#b07a3a" data-flat="1"/><circle cx="17" cy="-6" r="5" fill="#b07a3a" data-flat="1"/>
    <path d="M-14 12 Q0 24 14 12" stroke="#b07a3a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="-30" cy="8" rx="9" ry="6" fill="url(#gCheek)"/><ellipse cx="30" cy="8" rx="9" ry="6" fill="url(#gCheek)"/></g>`;

  /* far mountains, nearer blue hills, then green hills with a row of little pines. y is the horizon. */
  A.hills = (y = 430) => {
    const far = [[-900, -120], [-760, -200], [-640, -138], [-520, -236], [-400, -150], [-280, -214], [-150, -128], [-60, -196], [0, -120], [90, -200], [180, -140], [262, -248], [362, -148], [452, -218], [522, -128], [642, -240], [762, -140], [862, -208], [952, -128], [1062, -218], [1200, -118], [1320, -204], [1440, -132], [1560, -230], [1680, -146], [1800, -210], [1940, -130], [2100, -190]];
    let d = `M-900 ${y + 10} L-900 ${y - 120}`;
    for (let i = 1; i < far.length - 1; i += 2) d += ` Q${far[i][0]} ${y + far[i][1]} ${far[i + 1][0]} ${y + far[i + 1][1]}`;
    const snow = far.filter((q, i) => i % 2 === 1 && q[1] < -205).map(([x, dy]) => `<path d="M${x - 34} ${y + dy + 30} Q${x} ${y + dy - 6} ${x + 34} ${y + dy + 30} Q${x + 14} ${y + dy + 20} ${x} ${y + dy + 30} Q${x - 14} ${y + dy + 20} ${x - 34} ${y + dy + 30}Z" fill="#fff" opacity=".6" data-flat="1"/>`).join('');
    let mid = `M-900 ${y + 14} L-900 ${y - 60}`;
    for (let x = -900; x < 2100; x += 230) mid += ` Q${x + 115} ${y - 148 + ((x / 230) % 2 ? 26 : 0)} ${x + 230} ${y - 64}`;
    let pines = '';
    for (let k = 0; k < 54; k++) { const x = -880 + k * 56 + ((k * 37) % 23), py = y - 18 - Math.sin(k * 1.7) * 12; pines += `M${x} ${py.toFixed(0)} l-12 26 h24Z M${x} ${(py + 11).toFixed(0)} l-15 28 h30Z `; }
    return `<path d="${d} V${y + 10}Z" fill="url(#gHill2)" data-flat="1"/>${snow}<path d="${mid} V${y + 14}Z" fill="url(#gHill3)" data-flat="1"/>
      <path d="M-900 ${y + 36} Q-520 ${y - 70} -160 ${y - 20} Q160 ${y - 76} 380 ${y - 22} Q600 ${y - 66} 800 ${y - 30} Q1000 ${y - 70} 1200 ${y - 16} Q1560 ${y - 80} 2100 ${y - 10} V${y + 120} H-900Z" fill="url(#gHill1)" data-flat="1"/>
      <path d="${pines}" fill="#4fae7c" opacity=".7" data-flat="1"/><rect x="-900" y="${y - 30}" width="3000" height="56" fill="#fff" opacity=".16" data-flat="1"/>`;
  };

  A.tree = (kind = 0, s = 1) => {
    const b = kind === 1, f = b ? 'url(#gBlos)' : 'url(#gLeaf)', dk = b ? '#c9638f' : '#2f8a5e', lt = b ? '#fff5fa' : '#f0ffcc';
    const blobs = [[-36, -98, 40], [36, -102, 42], [0, -142, 46], [-56, -130, 30], [54, -136, 30], [0, -94, 40], [-22, -160, 26], [26, -164, 24]];
    return `<g transform="scale(${(s * 1.12).toFixed(3)})"><ellipse cx="-16" cy="3" rx="80" ry="13" fill="#0f4a3a" opacity=".32"/>
      <path d="M-14 2 Q-9 -40 -16 -82 L16 -82 Q9 -40 16 2 Q0 8 -14 2Z" fill="url(#gWood)"/><path d="M-5 -6 Q-2 -40 -7 -72" stroke="#e7bd9c" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
      <path d="M-2 -60 Q-30 -80 -40 -100 M4 -64 Q26 -84 38 -100" stroke="#8a5c40" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('')}
      ${[[30, -84, 15], [-22, -80, 16], [54, -112, 11], [2, -118, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${G(dk, 'sh')}" opacity=".4"/>`).join('')}
      ${[[-42, -116, 11], [-16, -156, 13], [28, -126, 10], [10, -108, 8], [48, -150, 8], [-58, -138, 8]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.5}" ry="${r}" fill="${G(lt, 'gl')}" opacity=".75"/>`).join('')}
      ${(b ? [[-30, -122], [12, -154], [42, -106], [-6, -98], [-52, -102], [28, -136], [-18, -140], [52, -128]] : [[-28, -110], [22, -144], [46, -100], [-48, -126], [4, -88]]).map(([x, y]) => (b ? `<circle cx="${x}" cy="${y}" r="4.500" fill="#fff" opacity=".92" data-flat="1"/><circle cx="${x}" cy="${y}" r="1.800" fill="#ffd166"/>` : `<circle cx="${x}" cy="${y}" r="6.500" fill="${G('#ff5f86', 'b')}"/>`)).join('')}</g>`;
  };

  A.bush = (c = '#86d98a', s = 1) => `<g transform="scale(${s})"><ellipse cx="-6" cy="2" rx="56" ry="8" fill="#0f4a3a" opacity=".28"/>${[[-28, -14, 22], [24, -16, 24], [0, -28, 26], [-50, -8, 14], [48, -8, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${G(c === '#a9e3ad' ? '#86d98a' : c, 'b')}"/>`).join('')}
    ${[[-22, -28], [14, -38], [32, -16], [-4, -12], [-44, -12], [44, -14]].map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="5" fill="${['#ff9ec7', '#fff', '#ffd166', '#ff9ec7', '#fff', '#c9a6ff'][k]}"/><circle cx="${x}" cy="${y}" r="1.800" fill="#ffd166"/>`).join('')}</g>`;

  A.fence = (x1, x2, y, c = '#fff') => {
    let s = `<rect x="${x1}" y="${y - 40}" width="${x2 - x1}" height="9" rx="4" fill="${c}" stroke="#e8d8f0" stroke-width="2"/><rect x="${x1}" y="${y - 20}" width="${x2 - x1}" height="9" rx="4" fill="${c}" stroke="#e8d8f0" stroke-width="2"/>`;
    for (let x = x1 + 6; x < x2; x += 30) s += `<path d="M${x} ${y} V${y - 52} L${x + 8} ${y - 62} L${x + 16} ${y - 52} V${y}Z" fill="${c}" stroke="#e8d8f0" stroke-width="2"/>`;
    return s;
  };

  A.castle = () => {
    const win = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="36" fill="url(#gWinGlow)"/><path d="M-14 20 V-6 A14 14 0 0 1 14 -6 V20Z" fill="url(#gWin)" stroke="#c9719f" stroke-width="3.200" stroke-linejoin="round"/>
      <path d="M0 -20 V20 M-14 2 H14" stroke="#c9719f" stroke-width="2.200"/><path d="M-9 14 V-4 A9 9 0 0 1 -3 -12" stroke="#fff" stroke-width="2.400" fill="none" opacity=".7" stroke-linecap="round"/><rect x="-19" y="20" width="38" height="6" rx="3" fill="#fbd2e3" data-flat="1"/>
      <path d="M-17 26 q8 12 17 2 q9 10 17 -2" fill="#5cc07c" data-flat="1"/>${[-10, 0, 10].map((a, k) => `<circle cx="${a}" cy="27" r="3.400" fill="${['#ff7fb2', '#fff', '#ffd166'][k]}" data-flat="1"/>`).join('')}</g>`;
    const tower = (x, w, top, roofH, base = 455) => {
      const l = x - w / 2, r = x + w / 2, e = w * 0.17, n = Math.round((w + 2 * e) / 13);
      return `<rect x="${l}" y="${top}" width="${w}" height="${base - top}" fill="url(#gWall2)"/><rect x="${l}" y="${top}" width="${w}" height="18" fill="#9a5786" opacity=".22" data-flat="1"/>
        ${Array.from({ length: Math.floor((base - top) / 34) }, (_, k) => `<rect x="${(l + 8 + ((k * 23) % Math.max(1, w - 40))).toFixed(0)}" y="${top + 30 + k * 34}" width="22" height="9" rx="4" fill="#fff" opacity=".3" data-flat="1"/>`).join('')}
        <path d="M${l - e} ${top + 4} L${x} ${top - roofH} L${r + e} ${top + 4} Q${x} ${top + 18} ${l - e} ${top + 4}Z" fill="url(#gRoof)"/>
        ${[0.3, 0.52, 0.74].map((t) => `<path d="M${(x - (w / 2 + e) * t).toFixed(1)} ${(top - roofH + (roofH + 4) * t).toFixed(1)} Q${x} ${(top - roofH + (roofH + 4) * t + 12 * t).toFixed(1)} ${(x + (w / 2 + e) * t).toFixed(1)} ${(top - roofH + (roofH + 4) * t).toFixed(1)}" stroke="#5a3fae" stroke-width="1.600" fill="none" opacity=".35"/>`).join('')}
        <path d="M${l - e + 10} ${top + 2} L${x - 4} ${top - roofH + 16} L${(x - w * 0.18).toFixed(1)} ${top + 6}Z" fill="#fff" opacity=".42" data-flat="1"/>
        ${Array.from({ length: n }, (_, k) => `<circle cx="${(l - e + 7 + k * ((w + 2 * e - 14) / (n - 1))).toFixed(1)}" cy="${(top + 9 + Math.sin((k / (n - 1)) * Math.PI) * 6).toFixed(1)}" r="4.600" fill="#fff7d6" stroke="#e0a43a" stroke-width="1.200" data-flat="1"/>`).join('')}
        <path d="M${x} ${top - roofH} V${top - roofH - 34}" stroke="#b9853a" stroke-width="3" stroke-linecap="round"/><path class="flag" d="M${x} ${top - roofH - 34} q14 -3 20 5 q8 8 20 4 q-8 10 -20 8 q-10 -2 -20 4Z" fill="#ff5f9f" data-flat="1"/>
        <circle cx="${x}" cy="${top - roofH}" r="5.500" fill="url(#gGold)"/>`;
    };
    let cren = '';
    for (let x = 470; x <= 716; x += 27.3) cren += `<rect x="${x.toFixed(1)}" y="246" width="18" height="20" rx="3" fill="url(#gWall)"/>`;
    return `<g class="castle">
      <ellipse cx="600" cy="462" rx="290" ry="24" fill="#2d1a4f" opacity=".34"/>
      ${tower(388, 50, 318, 70)}${tower(812, 50, 318, 70)}
      ${tower(600, 96, 156, 116, 300)}
      ${win(600, 214, 1.2)}
      <rect x="470" y="262" width="260" height="193" fill="url(#gWall)"/>${cren}<rect x="470" y="262" width="260" height="12" fill="#9a5786" opacity=".2" data-flat="1"/>
      ${[[500, 300], [684, 314], [504, 414], [676, 420], [650, 292], [545, 288], [690, 382], [494, 354]].map(([x, y]) => `<rect x="${x}" y="${y}" width="24" height="11" rx="4" fill="#fff" opacity=".34" data-flat="1"/><rect x="${x + 14}" y="${y + 15}" width="22" height="10" rx="4" fill="#b96b96" opacity=".16" data-flat="1"/>`).join('')}
      ${tower(443, 86, 200, 108)}${tower(757, 86, 200, 108)}
      <g class="heart-window"><circle cx="443" cy="258" r="38" fill="url(#gWinGlow)"/><path d="${A.heart(1.7)}" transform="translate(443 264)" fill="url(#gWin)" stroke="#c9719f" stroke-width="3" stroke-linejoin="round"/></g>
      ${win(757, 262, 1.05)}${win(443, 360, 0.95)}${win(757, 360, 0.95)}${win(522, 322, 0.95)}${win(678, 322, 0.95)}${win(388, 376, 0.66)}${win(812, 376, 0.66)}
      <path d="M470 282 Q600 304 730 282" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>
      ${[494, 530, 566, 634, 670, 706].map((x, i) => `<path d="M${x - 8} ${(285 + Math.sin(((x - 470) / 260) * Math.PI) * 11).toFixed(0)} h16 l-8 17Z" fill="${['#ff7fb2', '#ffd166', '#9a7fe0', '#9a7fe0', '#ffd166', '#ff7fb2'][i]}" data-flat="1"/>`).join('')}
      <path d="${A.heart(1.5)}" transform="translate(600 352)" fill="url(#gGold)" stroke="#c9871e" stroke-width="1.600"/>
      <path d="M552 455 V392 A48 48 0 0 1 648 392 V455Z" fill="#fff0f6" data-flat="1"/><path d="M562 455 V394 A38 38 0 0 1 638 394 V455Z" fill="url(#gDoor)"/>
      <path d="M600 357 V455 M581 364 V455 M619 364 V455" stroke="#5f3fa3" stroke-width="1.600" opacity=".45"/><path d="M570 452 V396 A30 30 0 0 1 586 368" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>
      <circle cx="590" cy="418" r="4.500" fill="url(#gGold)"/><circle cx="610" cy="418" r="4.500" fill="url(#gGold)"/>
      ${[0, 1, 2].map((k) => `<path d="M${536 - k * 14} ${455 + k * 8} H${664 + k * 14} v8 H${536 - k * 14}Z" fill="url(#gStone)"/><path d="M${536 - k * 14} ${455 + k * 8} H${664 + k * 14}" stroke="#fff" stroke-width="2" opacity=".8"/>`).join('')}
      ${[[498, 455, 1], [702, 455, -1]].map(([x, y, d]) => `<path d="M${x} ${y} q${d * 16} -40 ${d * 4} -84 q${d * -8} -30 ${d * 6} -56" stroke="#2f8a5e" stroke-width="4" fill="none" stroke-linecap="round"/>${[[10, -24, '#ff9ec7'], [6, -58, '#fff'], [4, -96, '#ffd166'], [10, -128, '#ff9ec7']].map(([a, b, c]) => `<ellipse cx="${x + d * (a + 9)}" cy="${y + b + 4}" rx="9" ry="5" fill="#5cc07c" transform="rotate(${d * 30} ${x + d * (a + 9)} ${y + b + 4})" data-flat="1"/><circle cx="${x + d * a}" cy="${y + b}" r="5.500" fill="${c}"/><circle cx="${x + d * a}" cy="${y + b}" r="2" fill="#ffd166"/>`).join('')}`).join('')}
    </g>`;
  };

  A.bakery = () => `<g>
    <ellipse cx="0" cy="4" rx="100" ry="14" fill="#5a3d7a" opacity=".12"/>
    <rect x="34" y="-176" width="26" height="60" rx="4" fill="#f7c9a8" stroke="#e0a07a" stroke-width="3"/>
    <g class="float"><circle cx="50" cy="-196" r="12" fill="#fff" opacity=".8"/><circle cx="62" cy="-214" r="9" fill="#fff" opacity=".6"/></g>
    <path d="M-80 0 V-92 H80 V0Z" fill="#fff4e0" stroke="#e6b98a" stroke-width="3"/>
    <path d="M-102 -86 Q0 -196 102 -86 Q92 -70 80 -84 Q70 -64 56 -82 Q44 -62 30 -80 Q16 -60 0 -78 Q-16 -60 -30 -80 Q-44 -62 -56 -82 Q-70 -64 -80 -84 Q-92 -70 -102 -86Z" fill="#ffb3d4" stroke="#e57aa8" stroke-width="3" stroke-linejoin="round"/>
    ${[[-50, -110, '#9fd2ff', 20], [-20, -130, '#fff08a', -30], [16, -124, '#a6eec0', 40], [48, -106, '#c9a6ff', -10], [-68, -94, '#fff08a', 60], [0, -100, '#9fd2ff', 70], [70, -92, '#ff7fb2', 20]].map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="12" height="5" rx="2.5" fill="${c}" transform="rotate(${r} ${x + 6} ${y + 2})"/>`).join('')}
    <circle cx="0" cy="-152" r="15" fill="#ff6b8a" stroke="#e04870" stroke-width="2.5"/><path d="M0 -166 Q4 -182 14 -186" stroke="#5fb86f" stroke-width="3" fill="none"/><circle cx="-5" cy="-157" r="4" fill="#fff" opacity=".7"/>
    <path d="M-20 0 V-40 A20 20 0 0 1 20 -40 V0Z" fill="#a6eec0" stroke="#5fc48a" stroke-width="3"/><circle cx="12" cy="-22" r="3" fill="#fff"/>
    <circle cx="-50" cy="-46" r="18" fill="#fff4b8" stroke="#e6b98a" stroke-width="3"/><path d="M-50 -64 V-28 M-68 -46 H-32" stroke="#e6b98a" stroke-width="2"/>
    <circle cx="50" cy="-46" r="18" fill="#fff4b8" stroke="#e6b98a" stroke-width="3"/><path d="M50 -64 V-28 M32 -46 H68" stroke="#e6b98a" stroke-width="2"/>
    <path d="M-80 -6 H80" stroke="#ffd1e8" stroke-width="8"/>
  </g>`;

  A.gazebo = () => `<g>
    <ellipse cx="0" cy="0" rx="118" ry="24" fill="#fff4fa" stroke="#eac6dc" stroke-width="3"/>
    ${[-92, -32, 32, 92].map((x) => `<rect x="${x - 8}" y="-152" width="16" height="152" rx="6" fill="#fff" stroke="#eac6dc" stroke-width="2.5"/>`).join('')}
    <ellipse cx="0" cy="-40" rx="38" ry="10" fill="#fff" stroke="#e48ab4" stroke-width="2"/><rect x="-4" y="-40" width="8" height="38" fill="#fff" stroke="#e48ab4" stroke-width="2"/>
    <path d="M-10 -58 h14 q0 12 -7 12 q-7 0 -7 -12Z" fill="#ffd1e8" stroke="#e48ab4" stroke-width="1.5"/>
    <path d="M-126 -150 Q0 -268 126 -150${A.scallop(126, -126, -150, 7, 16)}Z" fill="#ffc2dc" stroke="#e57aa8" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-90 -170 Q0 -240 90 -170" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>
    <path d="${A.heart(1.2)}" transform="translate(0 -226)" fill="url(#gGold)" stroke="#e6a52e" stroke-width="2"/>
    ${[-100, -60, -20, 20, 60, 100].map((x, i) => `<g transform="translate(${x} -146)">${A.flowerHead(['#fff08a', '#c9a6ff', '#9fd2ff'][i % 3], 7, false)}</g>`).join('')}
  </g>`;

  A.pond = (rx, ry) => `<g>
    <ellipse cx="0" cy="6" rx="${rx + 16}" ry="${ry + 11}" fill="#e9d6b0"/>
    <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="url(#gWater)"/>
    <ellipse cx="${-rx * 0.28}" cy="${-ry * 0.34}" rx="${rx * 0.5}" ry="${ry * 0.34}" fill="url(#gGloss)" opacity=".5"/>
    <path class="shimmer" d="M${-rx * 0.6} ${-ry * 0.1} h${rx * 0.4}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path class="shimmer" style="animation-delay:-1.5s" d="M${rx * 0.1} ${ry * 0.3} h${rx * 0.34}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path class="shimmer" style="animation-delay:-.8s" d="M${-rx * 0.2} ${ry * 0.55} h${rx * 0.26}" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    ${[[rx * 0.45, -ry * 0.15, 1], [-rx * 0.5, ry * 0.3, 0.8], [rx * 0.1, ry * 0.5, 0.7]].map(([x, y, s], i) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><path d="M-22 0 A22 9 0 1 1 22 0 L4 -1 L0 -5Z" fill="${G('#59c184', 'b')}"/>${i < 2 ? `<g transform="translate(6 -6)">${A.flowerHead('#ffd0e6', 7, false)}</g>` : ''}</g>`).join('')}
    ${[[-rx - 6, 0], [-rx + 8, -ry * 0.6]].map(([x, y], k) => `<path d="M${x} ${y} q-3 -24 ${k ? 4 : -4} -40 M${x + 8} ${y} q2 -20 8 -32" stroke="#2f8a5e" stroke-width="3.400" fill="none" stroke-linecap="round"/><ellipse cx="${x + (k ? 4 : -4)}" cy="${y - 44}" rx="4" ry="9" fill="#8a5c40"/>`).join('')}
    ${A.sparkle4(-rx * 0.1, -ry * 0.1, 7)}${A.sparkle4(rx * 0.2, ry * 0.4, 5)}
  </g>`;
  A.swan = () => `<ellipse cx="0" cy="10" rx="40" ry="5" fill="#2f78c0" opacity=".4"/><ellipse cx="0" cy="0" rx="26" ry="15" fill="${G('#ffffff', 'b')}"/><path d="M14 -4 Q30 -30 20 -40 Q10 -46 8 -34" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M6 -34 l-11 3 l10 4Z" fill="#ffa23f"/><circle cx="12" cy="-37" r="1.800" fill="#3a2152"/><path d="M-22 -2 Q-8 -14 8 -4" stroke="#dfe6fb" stroke-width="3" fill="none"/>`;

  A.butterfly = (c) => `<g class="flutter"><ellipse cx="-9" cy="-4" rx="10" ry="12" fill="${G(c, 'b')}" stroke="#fff" stroke-width="1.2"/><ellipse cx="9" cy="-4" rx="10" ry="12" fill="${G(c, 'b')}" stroke="#fff" stroke-width="1.2"/>
    <ellipse cx="-7" cy="9" rx="7" ry="8" fill="${G(sh(c, 0.3), 'b')}"/><ellipse cx="7" cy="9" rx="7" ry="8" fill="${G(sh(c, 0.3), 'b')}"/><circle cx="-10" cy="-6" r="2.500" fill="#fff" opacity=".8"/><circle cx="10" cy="-6" r="2.500" fill="#fff" opacity=".8"/></g><rect x="-2" y="-10" width="4" height="22" rx="2" fill="#5a3d7a"/>`;

  /** Rounded pill label behind a word */
  A.label = (text, size = 24) => {
    const w = text.length * size * 0.62 + 24;
    return `<rect x="${-w / 2}" y="${-size * 0.85 + 3}" width="${w}" height="${size * 1.35}" rx="${size * 0.67}" fill="#6a3d8f" opacity=".18" data-flat="1"/><rect x="${-w / 2}" y="${-size * 0.85}" width="${w}" height="${size * 1.35}" rx="${size * 0.67}" fill="#fff" opacity=".95"/>
      <text text-anchor="middle" y="${size * 0.22}" font-size="${size}" fill="#6d4a92">${text}</text>`;
  };
})();
