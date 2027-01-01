/* Art: princesses, unicorn, bunny chef, in the soft 3D look. Feet are at (0,0); characters face right.
   Every part of a princess can be chosen in the character maker (js/scenes/dressup.js). A saved look holds numbers into
   the lists in js/data.js; a part that a look does not name is drawn in its usual way, so looks saved long ago still work. */
(function () {
  const A = K.art, sh = K.shade, D = K.data;
  const G = (hex, kind) => K.look.fill(hex, kind);
  const at = (list, i) => list[((i | 0) % list.length + list.length) % list.length];
  const INK = '#3a2152';

  /* ---------- hair ---------- */
  const hairOf = (p) => {
    const h = at(D.HAIR_COLORS, p.hair), c = h.hex;
    return { F: h.rainbow ? 'url(#gHairRb)' : G(c, 'v'), c, cd: sh(c, -0.24), cl: sh(c, 0.45), s: p.streak != null && p.streak >= 0 ? at(D.HAIR_COLORS, p.streak).hex : null };
  };
  const shine = (d, h, w = 4) => `<path d="${d}" stroke="${h.cl}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity=".6"/>`;
  const strand = (d, h) => `<path d="${d}" stroke="${h.cd}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".4"/>`;
  const streak = (d, h, w = 5) => (h.s ? `<path d="${d}" stroke="${h.s}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity=".9"/>` : '');
  const mir = (s) => `${s}<g transform="scale(-1 1)">${s}</g>`;
  function hairBack(style, h) {
    const F = h.F;
    const cap = `<path d="M-55 -165 C-63 -236 63 -236 55 -165 L50 -140 L-50 -140Z" fill="${F}"/>`;
    switch (style) {
      case 0: return `<path d="M-56 -172 C-72 -244 72 -244 56 -172 C62 -146 66 -118 70 -90 Q60 -78 50 -90 Q40 -78 28 -92 L-28 -92 Q-40 -78 -50 -90 Q-60 -78 -70 -90 C-66 -118 -62 -146 -56 -172Z" fill="${F}"/>
        ${shine('M-60 -150 Q-65 -120 -63 -98 M60 -150 Q65 -120 63 -98', h)}${strand('M-52 -146 Q-56 -118 -53 -98 M52 -146 Q56 -118 53 -98', h)}${streak('M-64 -160 Q-70 -124 -67 -94', h)}`;
      case 1: return `${mir(`<circle cx="-44" cy="-208" r="25" fill="${G(h.c, 'b')}" data-rb="1"/><path d="M-56 -212 q10 -14 20 -2 q4 10 -6 14" stroke="${h.cd}" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/><ellipse cx="-52" cy="-220" rx="8" ry="4.5" fill="#fff" opacity=".4" transform="rotate(-30 -52 -220)"/>`)}
        <path d="M-55 -168 C-62 -238 62 -238 55 -168 L58 -126 Q0 -112 -58 -126Z" fill="${F}"/>${streak('M-58 -160 Q-60 -144 -57 -128', h)}`;
      case 2: {
        const pts = [[-60, -148, 24], [-64, -178, 25], [-52, -208, 26], [-27, -228, 26], [3, -234, 26], [32, -226, 26], [56, -205, 25], [65, -176, 24], [61, -147, 24], [-52, -122, 21], [53, -122, 21]];
        return pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${G(h.c, 'b')}" data-rb="1"/>`).join('') + pts.slice(0, 9).map(([x, y]) => `<ellipse cx="${x - 7}" cy="${y - 9}" rx="7" ry="4" fill="#fff" opacity=".32" transform="rotate(-30 ${x - 7} ${y - 9})"/>`).join('') + (h.s ? pts.filter((q, i) => i % 3 === 1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${h.s}" opacity=".85"/>`).join('') : '');
      }
      case 3: return cap;
      case 4: return `<path d="M-58 -165 C-66 -240 66 -240 58 -165 C63 -140 61 -124 50 -116 Q0 -108 -50 -116 C-61 -124 -63 -140 -58 -165Z" fill="${F}"/>${shine('M-60 -156 Q-63 -138 -56 -124 M60 -156 Q63 -138 56 -124', h)}${streak('M-62 -164 Q-66 -142 -58 -122', h)}`;
      case 5: return `${cap}<path d="M14 -224 C72 -264 108 -206 90 -150 C82 -120 92 -100 78 -80 C62 -102 54 -126 58 -156 C62 -190 46 -206 14 -208Z" fill="${F}"/>
        ${shine('M76 -206 Q92 -160 78 -112', h, 5)}${strand('M64 -212 Q80 -170 68 -120', h)}${streak('M86 -196 Q98 -156 84 -104', h)}`;
      case 6: return `${cap}${mir(`<path d="M-50 -178 C-86 -180 -96 -132 -84 -94 C-80 -78 -62 -80 -60 -96 C-56 -124 -50 -148 -46 -168Z" fill="${F}"/>${shine('M-78 -160 Q-86 -128 -76 -98', h)}${strand('M-66 -164 Q-74 -130 -68 -100', h)}`)}${streak('M-84 -150 Q-90 -124 -80 -96', h)}`;
      case 7: return `${cap}${mir(`<path d="M-48 -202 C-86 -172 -66 -122 -78 -86 C-86 -54 -72 -30 -90 -8 Q-62 0 -50 -22 C-40 -60 -36 -110 -30 -162Z" fill="${F}"/>${shine('M-66 -172 Q-74 -130 -70 -96 Q-68 -60 -78 -30', h)}${strand('M-54 -160 Q-60 -120 -58 -84 Q-56 -50 -62 -24', h)}`)}${streak('M-74 -150 Q-80 -112 -76 -80 Q-74 -48 -84 -18', h)}`;
      case 8: return `<circle cx="0" cy="-226" r="25" fill="${G(h.c, 'b')}" data-rb="1"/><path d="M-12 -232 q12 -14 24 0 q4 12 -8 16" stroke="${h.cd}" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/><ellipse cx="-9" cy="-238" rx="9" ry="4.5" fill="#fff" opacity=".4" transform="rotate(-24 -9 -238)"/>${cap}`;
      case 9: return `<path d="M-56 -165 C-64 -238 64 -238 56 -165 L55 -144 Q0 -134 -55 -144Z" fill="${F}"/>`;
    }
    return '';
  }
  const BANG_OF = [0, 1, 2, 3, 4, 5, 1, 5, 4, 3];
  A.BANG_OF = BANG_OF;
  function hairFront(p, h) {
    const F = h.F, style = p.style | 0, cap = 'M-55 -160 C-63 -240 63 -240 55 -160';
    const b = p.bangs != null ? p.bangs : BANG_OF[style] || 0;
    const top = shine('M-30 -206 Q-6 -219 20 -211', h, 6) + strand('M-40 -184 Q-44 -200 -33 -211 M36 -186 Q42 -200 33 -211 M4 -190 Q8 -203 3 -214', h);
    let s = '';
    switch (b) {
      case 0: s = `<path d="${cap} C46 -192 22 -198 8 -186 C-6 -204 -38 -198 -55 -160Z" fill="${F}"/>`; break;
      case 1: s = `<path d="${cap} Q45 -184 30 -182 Q18 -195 0 -186 Q-18 -195 -30 -182 Q-45 -184 -55 -160Z" fill="${F}"/>`; break;
      case 2: s = `<path d="${cap} Q30 -196 0 -192 Q-30 -196 -55 -160Z" fill="${F}"/>${[[-34, -200], [-12, -208], [12, -208], [34, -200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${G(h.c, 'b')}" data-rb="1"/>`).join('')}`; break;
      case 3: s = `<path d="${cap} C40 -200 0 -206 -20 -190 C-36 -184 -48 -176 -55 -160Z" fill="${F}"/>`; break;
      case 4: s = `<path d="${cap} L51 -181 Q0 -175 -51 -181Z" fill="${F}"/>${strand('M-30 -180 V-196 M-10 -178 V-198 M10 -178 V-198 M30 -180 V-196', h)}`; break;
      case 5: s = `<path d="${cap} C44 -190 18 -200 -2 -190 C-20 -200 -42 -190 -55 -160Z" fill="${F}"/>`; break;
      default: s = `<path d="${cap} C44 -204 -44 -204 -55 -160Z" fill="${F}"/>`;
    }
    s += top + streak('M-44 -186 Q-40 -204 -24 -212', h, 6);
    // the parts that belong to the hairstyle itself
    if (style === 0 || style === 7) s += `<path d="M-53 -170 Q-62 -138 -50 -108 Q-42 -134 -44 -164Z M53 -170 Q62 -138 50 -108 Q42 -134 44 -164Z" fill="${F}"/>`;
    if (style === 4) s += `<path d="M-56 -168 Q-60 -140 -52 -118 Q-46 -140 -46 -170Z M56 -168 Q60 -140 52 -118 Q46 -140 46 -170Z" fill="${F}"/>`;
    if (style === 9) s += `<path d="M-55 -166 Q-58 -150 -51 -140 Q-47 -152 -47 -168Z M55 -166 Q58 -150 51 -140 Q47 -152 47 -168Z" fill="${F}"/>`;
    if (style === 3) s += `${[[40, -128], [46, -110], [50, -92], [52, -74], [52, -57]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${14 - i}" ry="11" fill="${G(i % 2 ? h.cd : h.c, 'b')}" data-rb="1"/>`).join('')}
        <path d="M52 -46 l-8 10 M52 -46 l8 10" stroke="${h.c}" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="-46" r="6.5" fill="${G('#ff8fb8', 'b')}"/>`;
    if (style === 5) s += `<circle cx="24" cy="-218" r="11" fill="${G('#ff8fb8', 'b')}"/><circle cx="20" cy="-222" r="3" fill="#fff" opacity=".8"/>`;
    if (style === 6) s += mir(`<path d="M-58 -172 l-12 -9 q-4 9 2 16Z M-58 -172 l-10 9 q8 5 14 -1Z" fill="${G('#ff8fb8', 'b')}"/><circle cx="-57" cy="-172" r="5" fill="${G('#ff6fa8', 'b')}"/>`);
    return h.F === 'url(#gHairRb)' ? s.replace(/fill="[^"]*" data-rb="1"/g, 'fill="url(#gHairRb)"') : s;
  }
  const hairB = (p, h) => { const s = hairBack(p.style | 0, h); return h.F === 'url(#gHairRb)' ? s.replace(/fill="[^"]*" data-rb="1"/g, 'fill="url(#gHairRb)"') : s; };

  /* ---------- crowns and things worn in the hair ---------- */
  function crown(i) {
    const gem = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${G(c, 'b')}" stroke="#fff" stroke-width="1.4"/>`;
    switch (i) {
      case 0: return `<path d="M-28 -211 L-20 -234 L-10 -220 L0 -246 L10 -220 L20 -234 L28 -211 Q0 -203 -28 -211Z" fill="url(#gGold)" stroke="#c9871e" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M-22 -214 L-19.500 -228 M0 -216 L0 -238" stroke="#fff" stroke-width="2.2" opacity=".7" stroke-linecap="round"/>${gem(0, -222, 5.5, '#ff7fb2')}${gem(-16, -215, 3.2, '#9fd2ff')}${gem(16, -215, 3.2, '#a6eec0')}`;
      case 1: return [[-44, -192], [-32, -208], [-14, -216], [6, -218], [26, -212], [42, -198]].map(([x, y], j) =>
        `<g transform="translate(${x} ${y})">${j % 2 ? '' : `<ellipse cx="9" cy="5" rx="8" ry="4" fill="${G('#6fca84', 'b')}" transform="rotate(30 9 5)"/>`}${A.flowerHead(['#ff9ec7', '#fff08a', '#c9a6ff', '#9fd2ff', '#ffb38a', '#ff9ec7'][j], 9, false)}</g>`).join('');
      case 2: return `<path d="M-32 -206 L-37 -252 L-17 -228 L0 -262 L17 -228 L37 -252 L32 -206 Q0 -198 -32 -206Z" fill="url(#gGold)" stroke="#c9871e" stroke-width="2" stroke-linejoin="round"/>
        <path d="M-27 -210 L-31 -240 M0 -212 L0 -250 M27 -210 L31 -240" stroke="#fff" stroke-width="2.4" opacity=".65" stroke-linecap="round"/>
        ${gem(0, -222, 7, '#c9a6ff')}${gem(-20, -216, 4.5, '#ff7fb2')}${gem(20, -216, 4.5, '#9fd2ff')}${gem(0, -264, 5, '#fff6b0')}${gem(-37, -254, 4, '#fff6b0')}${gem(37, -254, 4, '#fff6b0')}`;
      case 3: return `<g transform="translate(32 -206) rotate(18)"><path d="M-4 6 L-10 24 M4 6 L10 24" stroke="#ff8fb8" stroke-width="6" stroke-linecap="round"/><path d="M0 0 L-26 -16 Q-32 0 -26 16Z M0 0 L26 -16 Q32 0 26 16Z" fill="${G('#ff8fb8', 'b')}"/>
        <path d="M-22 -9 Q-26 0 -22 9 M22 -9 Q26 0 22 9" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/><circle r="7.5" fill="${G('#ff6fa8', 'b')}"/></g>`;
      case 4: return `<path d="M-46 -194 Q0 -238 46 -194" stroke="#ffb3d4" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M-40 -204 L-36 -230 L-24 -212Z M40 -204 L36 -230 L24 -212Z" fill="#fff" stroke="#ffb3d4" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-10 -214 L0 -268 L10 -214Z" fill="url(#gGold)" stroke="#c9871e" stroke-width="1.8" stroke-linejoin="round"/><path d="M-6 -226 Q0 -230 6 -228 M-4.500 -241 Q0 -245 4.500 -243 M-2.500 -254 Q0 -257 2.500 -256" stroke="#fff" stroke-width="2.2" fill="none" opacity=".85" stroke-linecap="round"/>`;
      case 5: return `<path d="M-30 -208 Q0 -200 30 -208 L26 -222 Q0 -214 -26 -222Z" fill="url(#gGold)" stroke="#c9871e" stroke-width="1.8"/>
        <path d="${A.heart(1.5)}" transform="translate(0 -230)" fill="${G('#ff7fb2', 'b')}"/><path d="${A.heart(0.8)}" transform="translate(-24 -224)" fill="${G('#ffb3d4', 'b')}"/><path d="${A.heart(0.8)}" transform="translate(24 -224)" fill="${G('#ffb3d4', 'b')}"/>
        <circle cx="-6" cy="-238" r="3" fill="#fff" opacity=".8"/>`;
      case 6: return `<path d="M-48 -192 Q0 -236 48 -192" stroke="#ff8fb8" stroke-width="7" fill="none" stroke-linecap="round"/>
        ${mir(`<path d="M-48 -198 L-44 -244 L-16 -220Z" fill="${G('#fff', 'b')}" stroke="#ffb3d4" stroke-width="2.5" stroke-linejoin="round"/><path d="M-42 -206 L-40 -232 L-25 -218Z" fill="#ff9ec7"/>`)}`;
      case 7: return `<g transform="translate(36 -204) rotate(14)"><path d="${A.star(15)}" fill="url(#gGold)" stroke="#c9871e" stroke-width="1.8" stroke-linejoin="round"/><circle cx="-4" cy="-4" r="3" fill="#fff" opacity=".8"/></g>${A.sparkle4(52, -224, 6, '#fff8c8')}`;
    }
    return '';
  }

  /* ---------- face ---------- */
  function eye(d, p) {
    const ic = at(D.EYE_COLORS, p.eye).hex, k = p.eyes | 0;
    const rx = k === 1 ? 9.2 : 10.5, ry = k === 1 ? 14.6 : k === 2 ? 11.5 : 13;
    const lash = p.lash | 0;
    return `<g transform="translate(${d * 19} -157)"><ellipse rx="${rx}" ry="${ry}" fill="#fff"/><ellipse cy="1.5" rx="${rx - 1.9}" ry="${ry - 2.2}" fill="${G(ic, 'ir')}"/><ellipse cy="2.5" rx="4" ry="5.4" fill="#22122f" data-flat="1"/>
      <ellipse cy="${ry - 5}" rx="5.4" ry="2.5" fill="${sh(ic, 0.6)}" opacity=".55" data-flat="1"/>
      ${k === 3 ? A.sparkle4(-3, -4, 5.4) : '<circle cx="-3" cy="-4.2" r="3.7" fill="#fff" data-flat="1"/>'}<circle cx="3.6" cy="5.4" r="1.8" fill="#fff" opacity=".9"/>
      ${k === 2 ? `<path d="M${-rx - 1.5} -1 A${rx + 1.5} ${ry + 1.5} 0 0 1 ${rx + 1.5} -1 Q0 -8 ${-rx - 1.5} -1Z" fill="${p.skin}" data-flat="1"/><path d="M${-rx - 1} -1 Q0 -8 ${rx + 1} -1" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`
        : `<path d="M${-rx - 0.5} -3 Q${-rx + 0.5} ${-ry - 1} 0 ${-ry - 1.5} Q${rx - 0.5} ${-ry - 1} ${rx + 0.5} -3" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`}
      ${lash === 2 ? '' : `<path d="M${d * (rx - 0.5)} ${k === 2 ? -3 : -7.5} l${d * (lash ? 8 : 6)} ${lash ? -6.5 : -4.5} M${d * (rx + 1)} ${k === 2 ? 1 : -2.5} l${d * (lash ? 8.5 : 6.5)} ${lash ? -3 : -1.8}${lash ? ` M${d * (rx - 3.5)} ${k === 2 ? -6 : -11} l${d * 5} -7` : ''}" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>`}</g>`;
  }
  function face(p, h) {
    const skin = p.skin, skinD = sh(skin, -0.16), lip = at(D.LIP_COLORS, p.lip).hex, ch = p.cheek | 0;
    const blush = (o) => `<ellipse cx="-32" cy="-138" rx="13.500" ry="8.500" fill="url(#gCheek)" opacity="${o}"/><ellipse cx="32" cy="-138" rx="13.500" ry="8.500" fill="url(#gCheek)" opacity="${o}"/>`;
    const cheeks = ch === 4 ? '' : ch === 1 ? blush(0.6) + mir([[-25, -141], [-31, -135], [-37, -141], [-30, -146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${sh(skin, -0.32)}" data-flat="1"/>`).join(''))
      : ch === 2 ? blush(0.45) + mir(`<path d="${A.heart(0.55)}" transform="translate(-33 -133)" fill="#ff6f9f" opacity=".85"/>`)
      : ch === 3 ? blush(0.45) + mir(`<path d="${A.star(6.5)}" transform="translate(-33 -137)" fill="#ffcf4a" stroke="#fff" stroke-width="1"/>`) : blush(1);
    return `${mir(`<circle cx="-49" cy="-158" r="8" fill="${G(skin, 'sk')}"/>`)}
    <circle cx="0" cy="-165" r="50" fill="${G(skin, 'sk')}"/>
    ${cheeks}
    <g class="brows"><path d="M-27 -181 Q-17 -186 -8 -180 M27 -181 Q17 -186 8 -180" stroke="${h.cd}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/></g>
    <g class="eyes">${eye(-1, p)}${eye(1, p)}</g>
    <path class="eyes-happy" d="M-28 -155 Q-19 -168 -10 -155 M10 -155 Q19 -168 28 -155" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M-2.300 -145 Q0 -142.500 2.300 -145" stroke="${skinD}" stroke-width="2.3" fill="none" stroke-linecap="round"/>
    <g class="mouth"><path d="M-9 -137 Q0 -125 9 -137 Q0 -133.500 -9 -137Z" fill="${lip}" data-flat="1"/><path d="M-4.500 -132 Q0 -128.500 4.500 -132" stroke="${sh(lip, 0.5)}" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    <g class="mouth-open"><path d="M-9.500 -137 Q0 -120 9.500 -137Z" fill="${sh(lip, -0.25)}" stroke="${lip}" stroke-width="1.6" stroke-linejoin="round" data-flat="1"/><ellipse cx="0" cy="-128.500" rx="4.200" ry="2.600" fill="#ff8fa8" data-flat="1"/></g>
    <path class="mouth-sad" d="M-5.500 -133 Q0 -130.500 5.500 -133" stroke="${lip}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path class="sad-brows" d="M-27 -183 Q-17 -189 -8 -183 M27 -183 Q17 -189 8 -183" stroke="${h.cd}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>`;
  }
  function worn(p) {
    const g = p.glasses | 0, e = p.ear | 0;
    const frame = '#e05c90';
    let s = '';
    if (e === 1) s += mir(`<circle cx="-51" cy="-146" r="4.6" fill="${G('#ffffff', 'b')}" stroke="#d9cdea" stroke-width="1"/>`);
    if (e === 2) s += mir('<circle cx="-52" cy="-142" r="6.500" fill="none" stroke="url(#gGold)" stroke-width="2.6"/>');
    if (e === 3) s += mir(`<path d="M-51 -150 V-145" stroke="#e2941b" stroke-width="1.6"/><path d="${A.star(6.5)}" transform="translate(-51 -139)" fill="url(#gGold)" stroke="#c9871e" stroke-width="1"/>`);
    if (g) {
      const lens = g === 1 ? (x) => `<circle cx="${x}" cy="-156" r="15.500" fill="#fff" fill-opacity=".2" stroke="${frame}" stroke-width="3"/>`
        : g === 2 ? (x) => `<path d="${A.heart(1.5)}" transform="translate(${x} -149)" fill="#fff" fill-opacity=".2" stroke="${frame}" stroke-width="3" stroke-linejoin="round"/>`
        : (x) => `<path d="${A.star(18)}" transform="translate(${x} -156)" fill="#fff" fill-opacity=".2" stroke="${frame}" stroke-width="3" stroke-linejoin="round"/>`;
      s += `${lens(-19)}${lens(19)}<path d="M-4.500 -158 Q0 -162 4.500 -158 M-34 -158 L-48 -161 M34 -158 L48 -161" stroke="${frame}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }
    return s;
  }

  /* ---------- dresses ---------- */
  const pearls = (pts, r = 4.2) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('');
  const sash = `<path d="M-17 -89 Q0 -83 17 -89" stroke="url(#gGold)" stroke-width="6" fill="none" stroke-linecap="round"/><circle cy="-85" r="4.800" fill="url(#gGold)" stroke="#c9871e" stroke-width="1"/>`;
  const bell = (w) => `M-15 -86 C-34 -64 ${-w + 10} -34 ${-w} -6${A.scallop(-w, w, -6, 6, 11)} C${w - 10} -34 34 -64 15 -86Z`;
  const folds = (cd) => `<path d="M-8 -80 Q-30 -44 -36 0 M8 -80 Q16 -40 18 2 M-22 -74 Q-56 -40 -62 -8 M22 -76 Q52 -44 60 -8" stroke="${cd}" stroke-width="2.4" fill="none" opacity=".28" stroke-linecap="round"/>
    <path d="M-18 -72 Q-42 -44 -50 -10" stroke="#fff" stroke-width="5.5" fill="none" opacity=".32" stroke-linecap="round"/>`;
  const glints = (pts) => pts.map(([x, y, r]) => A.sparkle4(x, y, r || 4.5)).join('');
  function skirt(style, c, t) {
    const F = G(c, 'dr'), cd = sh(c, -0.24), T = G(t, 'v');
    switch (style) {
      case 0: return `<path d="${bell(80)}" fill="${F}"/>
        <path d="M-15 -86 C-30 -70 -52 -50 -58 -34 Q-46 -24 -34 -34 Q-22 -22 -11 -33 Q0 -22 11 -33 Q22 -22 34 -34 Q46 -24 58 -34 C52 -50 30 -70 15 -86Z" fill="${T}" opacity=".78"/>
        ${folds(cd)}${pearls([-80, -53.300, -26.700, 0, 26.700, 53.300, 80].map((x) => [x, -6]))}${glints([[-40, -22], [30, -40], [56, -18, 3.5], [-12, -50, 3.5], [8, -16]])}${sash}`;
      case 1: {
        const tier = (y1, y2, w1, w2, f) => `<path d="M${-w1} ${y1} L${-w2} ${y2}${A.scallop(-w2, w2, y2, Math.round(w2 / 14), 10)} L${w1} ${y1}Z" fill="${f}"/><path d="M${-w2 + 6} ${y2 - 3}${A.scallop(-w2 + 6, w2 - 6, y2 - 3, Math.round(w2 / 14), 9)}" stroke="#fff" stroke-width="2.4" fill="none" opacity=".55"/>`;
        return tier(-40, -6, 50, 80, G(c, 'v')) + tier(-64, -32, 32, 62, T) + tier(-88, -56, 15, 44, G(c, 'v')) + `<rect x="-17" y="-92" width="34" height="8" rx="4" fill="#fff" opacity=".9"/>`;
      }
      case 2: {
        const stars = [[-30, -30], [10, -52], [38, -22], [-8, -16], [-44, -12], [24, -70], [-18, -62], [52, -10]];
        return `<path d="M-14 -86 L-72 -8 Q0 8 72 -8 L14 -86Z" fill="${F}"/><path d="M-10 -80 L-48 -14 Q-36 -8 -24 -10 L-2 -80Z" fill="#fff" opacity=".2"/>
          ${stars.map(([x, y], i) => `<path d="${A.star(i % 2 ? 5 : 7)}" transform="translate(${x} ${y})" fill="${i % 3 ? '#fff' : '#ffe08a'}"/>`).join('')}
          <path d="M-70 -9 Q0 7 70 -9" stroke="${t}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-17 -88 Q0 -82 17 -88" stroke="url(#gGold)" stroke-width="5.500" fill="none" stroke-linecap="round"/>`;
      }
      case 3: {
        let s = '';
        [-3, 3, -2, 2, -1, 1, 0].forEach((i) => { s += `<ellipse cx="0" cy="-42" rx="22" ry="46" transform="rotate(${i * 13} 0 -86)" fill="${Math.abs(i) % 2 ? T : G(c, 'v')}"/>`; });
        [-2, 2, -1, 1, 0].forEach((i) => { s += `<ellipse cx="0" cy="-62" rx="13" ry="26" transform="rotate(${i * 17} 0 -88)" fill="${Math.abs(i) % 2 ? G(c, 'v') : T}"/>`; });
        return s + `<path d="M-16 -90 Q0 -84 16 -90" stroke="#6fca84" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      }
      case 4: return `<path d="M-14 -86 L-72 -4 L-54 -14 L-36 0 L-18 -12 L0 2 L18 -12 L36 0 L54 -14 L72 -4 L14 -86Z" fill="${F}"/>
        <path d="M-14 -86 L-50 -20 L-30 -28 L-12 -16 L6 -28 L26 -18 L48 -26 L14 -86Z" fill="${T}" opacity=".75"/>
        ${glints([[-30, -40, 6], [22, -50, 5], [40, -20, 4], [-52, -14, 4], [0, -8, 4]])}<path d="M-16 -89 Q0 -83 16 -89" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>`;
      case 5: return `<path d="${`M-15 -86 C-30 -60 -50 -30 -58 -6${A.scallop(-58, 58, -6, 7, 9)} C50 -30 30 -60 15 -86Z`}" fill="${F}"/>
        <path d="M-56 -12 Q0 2 56 -12" stroke="${t}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-10 -80 Q-28 -44 -34 -12" stroke="#fff" stroke-width="5" fill="none" opacity=".28" stroke-linecap="round"/>
        ${[[-26, -50, 0], [14, -64, 1], [30, -30, 0], [-6, -28, 1], [-36, -24, 1], [6, -46, 0]].map(([x, y, m]) => (m ? `<path d="M3 -6 A6 6 0 1 0 6 4 A5 5 0 1 1 3 -6Z" transform="translate(${x} ${y})" fill="#fff6c2"/>` : `<path d="${A.star(5)}" transform="translate(${x} ${y})" fill="#fff"/>`)).join('')}`;
      case 6: return `<path d="${bell(84)}" fill="${F}"/>
        <path d="M-15 -86 Q-52 -62 -68 -22 Q-56.500 -12 -45 -22 Q-34 -10 -22.500 -21 Q-11 -10 0 -21 Q11 -10 22.500 -21 Q34 -10 45 -22 Q56.500 -12 68 -22 Q52 -62 15 -86Z" fill="${T}" opacity=".85"/>
        <path d="M-15 -86 Q-40 -72 -47 -50 Q-38 -42 -30 -50 Q-22 -41 -14 -49 Q-7 -41 0 -49 Q7 -41 14 -49 Q22 -41 30 -50 Q38 -42 47 -50 Q40 -72 15 -86Z" fill="#fff5fa" opacity=".72"/>
        ${folds(cd)}${pearls([-84, -56, -28, 0, 28, 56, 84].map((x) => [x, -6]))}${pearls([-56.500, -34, -11, 11, 34, 56.500].map((x) => [x, -16]), 2.6)}${glints([[-44, -30], [34, -36], [60, -14, 3.5], [0, -34, 3.5], [-18, -62, 3.5], [20, -64, 3.5]])}
        ${sash}<path d="M0 -85 l-13 -8 q-4 8 1 15Z M0 -85 l13 -8 q4 8 -1 15Z" fill="url(#gGold)"/>`;
      case 7: return `${mir(`<rect x="-16" y="-62" width="10" height="56" rx="5" fill="${G('#ffe6ef', 'h')}"/>`)}
        <ellipse cx="0" cy="-62" rx="66" ry="22" fill="${F}"/>${Array.from({ length: 13 }, (_, i) => `<circle cx="${(-60 + i * 10).toFixed(0)}" cy="${(-52 + Math.sin((i / 12) * Math.PI) * 12).toFixed(1)}" r="7" fill="${F}"/>`).join('')}
        <ellipse cx="0" cy="-70" rx="52" ry="17" fill="${T}" opacity=".85"/><ellipse cx="0" cy="-78" rx="36" ry="11" fill="#fff" opacity=".5"/>
        ${glints([[-36, -64, 4], [30, -70, 4], [0, -58, 4]])}<path d="M-17 -88 Q0 -82 17 -88" stroke="url(#gGold)" stroke-width="5.500" fill="none" stroke-linecap="round"/>`;
    }
    return '';
  }
  function wings(k, c) {
    if (!k) return '';
    const w = k === 2
      ? `<ellipse cx="-56" cy="-132" rx="44" ry="28" transform="rotate(-28 -56 -132)" fill="${G(c, 'b')}" stroke="#fff" stroke-width="2.5"/><ellipse cx="-44" cy="-90" rx="28" ry="20" transform="rotate(22 -44 -90)" fill="${G(sh(c, 0.3), 'b')}" stroke="#fff" stroke-width="2.5"/>
         <circle cx="-66" cy="-138" r="8" fill="#fff" opacity=".7"/><circle cx="-50" cy="-124" r="5" fill="#fff" opacity=".7"/><circle cx="-48" cy="-90" r="6" fill="#fff" opacity=".7"/>`
      : k === 3
        ? `<path d="M-20 -116 C-46 -176 -104 -168 -100 -118 Q-92 -110 -86 -118 Q-86 -96 -72 -100 Q-70 -82 -56 -88 Q-50 -74 -22 -92Z" fill="${G('#ffffff', 'b')}" stroke="#e2d6f5" stroke-width="2"/>
           <path d="M-40 -136 Q-66 -150 -86 -128 M-36 -120 Q-56 -126 -70 -108 M-32 -106 Q-46 -108 -54 -96" stroke="#d9cdf2" stroke-width="2" fill="none" stroke-linecap="round"/>`
        : `<ellipse cx="-50" cy="-128" rx="40" ry="22" transform="rotate(-32 -50 -128)" fill="#fff" fill-opacity=".62" stroke="${c}" stroke-width="3"/>
           <ellipse cx="-40" cy="-92" rx="26" ry="15" transform="rotate(24 -40 -92)" fill="#fff" fill-opacity=".62" stroke="${c}" stroke-width="3"/><path d="M-30 -118 Q-52 -134 -74 -138 M-30 -100 Q-44 -92 -56 -86" stroke="${c}" stroke-width="1.6" fill="none" opacity=".5"/>`;
    return `<g class="wings">${mir(w)}</g>`;
  }
  const dressOf = (p) => { const c = at(D.DRESS_COLORS, p.color).hex; return { c, cd: sh(c, -0.22), t: p.trim != null && p.trim >= 0 ? at(D.DRESS_COLORS, p.trim).hex : sh(c, 0.52) }; };
  function top(p, d) {
    const skin = p.skin, sl = p.sleeve | 0;
    const arm = `<path d="M-25 -106 Q-37 -92 -37 -77 M25 -106 Q37 -92 37 -77" stroke="${skin}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
    return `<path d="M-19 -117 Q0 -111 19 -117 L16 -85 Q0 -81 -16 -85Z" fill="${G(d.c, 'v')}"/>
    <path d="M-7 -111 Q0 -98 -3.500 -86 M7 -111 Q2 -98 5 -86" stroke="#fff" stroke-width="1.5" fill="none" opacity=".45"/>
    <path d="M-18 -116 Q0 -108 18 -116" stroke="#fff" stroke-width="3.2" fill="none" opacity=".95" stroke-linecap="round"/>
    <circle cy="-103" r="4.2" fill="${G('#9fe8ff', 'b')}" stroke="#fff" stroke-width="1.3"/>
    ${arm}${sl === 2 ? `<path d="M-25 -106 Q-36 -93 -36.500 -82 M25 -106 Q36 -93 36.500 -82" stroke="${d.c}" stroke-width="12.500" fill="none" stroke-linecap="round"/><path d="M-41 -81 h9 M32 -81 h9" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>` : ''}
    ${mir(`<circle cx="-37" cy="-74" r="7.200" fill="${G(skin, 'sk')}"/>`)}
    ${sl === 0 ? mir(`<circle cx="-22" cy="-111" r="12.500" fill="${G(d.t, 'b')}"/>`) : sl === 2 ? mir(`<circle cx="-22" cy="-111" r="9.500" fill="${G(d.c, 'b')}"/>`)
      : sl === 3 ? mir(`<path d="M-13 -117 Q-36 -124 -42 -98 Q-33 -104 -27 -98 Q-22 -104 -17 -99Z" fill="${G(d.t, 'v')}"/>`) : `<path d="M-13 -116 L-11 -127 M13 -116 L11 -127" stroke="${d.c}" stroke-width="4" stroke-linecap="round"/>`}`;
  }

  A.princess = (p) => {
    const skin = p.skin, h = hairOf(p), d = dressOf(p);
    const wk = p.wings != null ? p.wings : p.dress === 4 ? 1 : 0;
    return `
    <ellipse cx="0" cy="1" rx="62" ry="11" fill="#3d2466" opacity=".3"/>
    ${wings(wk, wk === 2 ? d.t : d.cd)}
    ${hairB(p, h)}
    ${mir(`<ellipse cx="-15" cy="-4" rx="13" ry="7" fill="${G(d.cd, 'b')}"/><ellipse cx="-18" cy="-6.500" rx="4.500" ry="1.800" fill="#fff" opacity=".55"/>`)}
    ${skirt(p.dress | 0, d.c, d.t)}
    ${top(p, d)}
    <rect x="-7" y="-128" width="14" height="16" rx="5" fill="${sh(skin, -0.14)}" data-flat="1"/>
    ${face(p, h)}
    ${hairFront(p, h)}
    ${crown(p.crown)}${worn(p)}`;
  };
  /* ---------- mermaid: a princess with a tail (m = { tail, fin } ) ---------- */
  A.TAIL_COLORS = ['#7fd8c8', '#9fd2ff', '#c9a6ff', '#ff9ec7', '#6cd48a', '#ffd166', '#ff8f8f', '#b0f0ff'];
  A.TAIL_NAMES = ['teal', 'blue', 'purple', 'pink', 'green', 'gold', 'coral', 'aqua'];
  A.FIN_NAMES = ['fan fin', 'swirl fin', 'frilly fin'];
  A.finPath = (f) => [
    'M0 -14 C-20 -4 -46 0 -40 18 C-24 12 -10 8 0 4 C10 8 24 12 40 18 C46 0 20 -4 0 -14Z',
    'M0 -14 C-30 -10 -56 -20 -62 -2 C-40 -6 -20 4 0 4 C20 4 40 -6 62 -2 C56 -20 30 -10 0 -14Z',
    'M0 -14 C-16 -6 -40 -2 -44 14 Q-30 6 -22 16 Q-12 6 0 16 Q12 6 22 16 Q30 6 44 14 C40 -2 16 -6 0 -14Z',
  ][f % 3];
  A.mermaid = (p, m) => {
    const skin = p.skin, h = hairOf(p);
    const tc = A.TAIL_COLORS[m.tail % A.TAIL_COLORS.length], tcD = sh(tc, -0.25), tcL = sh(tc, 0.45);
    return `
    ${hairB(p, h)}
    <g class="tail"><path d="M-26 -94 C-32 -54 -14 -32 -6 -14 L6 -14 C14 -32 32 -54 26 -94Z" fill="${G(tc, 'h')}"/>
      <path d="M-18 -78 q6 6 12 0 q6 6 12 0 q6 6 12 0 M-14 -62 q6 6 12 0 q6 6 12 0 M-10 -46 q5 5 10 0 q5 5 10 0 M-6 -30 q6 6 12 0" stroke="${tcL}" stroke-width="2.5" fill="none" opacity=".9"/>
      <path class="fin" d="${A.finPath(m.fin || 0)}" fill="${G(tcL, 'v')}" stroke="${tcD}" stroke-width="2" stroke-linejoin="round" stroke-opacity=".5"/></g>
    <path d="M-20 -116 Q0 -110 20 -116 L22 -94 Q0 -88 -22 -94Z" fill="${G(skin, 'sk')}"/>
    ${pearls([-16, -8, 0, 8, 16].map((x) => [x, -94]), 3.6)}
    ${[-11, 11].map((x) => `<path d="M${x - 10} -104 Q${x} -122 ${x + 10} -104Z" fill="${G(tcL, 'b')}"/><path d="M${x} -104 V-116 M${x - 5} -105 L${x - 3} -115 M${x + 5} -105 L${x + 3} -115" stroke="${tcD}" stroke-width="1.2" opacity=".6"/>`).join('')}
    <path d="M-25 -110 Q-37 -96 -37 -81 M25 -110 Q37 -96 37 -81" stroke="${skin}" stroke-width="11" fill="none" stroke-linecap="round"/>
    ${mir(`<circle cx="-37" cy="-78" r="7.200" fill="${G(skin, 'sk')}"/>`)}
    <rect x="-7" y="-128" width="14" height="16" rx="5" fill="${sh(skin, -0.14)}" data-flat="1"/>
    ${face(p, h)}
    ${hairFront(p, h)}
    ${crown(p.crown)}${worn(p)}`;
  };
  /** Just the head (for portraits & option thumbnails). */
  A.princessHead = (p) => {
    const h = hairOf(p);
    return `<g transform="translate(0 165)">${hairB(p, h)}<rect x="-20" y="-125" width="40" height="30" fill="${at(D.DRESS_COLORS, p.color).hex}"/>
      <rect x="-7" y="-128" width="14" height="16" rx="5" fill="${sh(p.skin, -0.14)}" data-flat="1"/>
      ${face(p, h)}${hairFront(p, h)}${crown(p.crown)}${worn(p)}</g>`;
  };
  A.skirtOnly = (style, colorIdx, trimIdx) => {
    const d = dressOf({ color: colorIdx, trim: trimIdx });
    return `<g transform="translate(0 50)">${skirt(style, d.c, d.t)}<path d="M-19 -117 Q0 -111 19 -117 L16 -85 Q0 -81 -16 -85Z" fill="${G(d.c, 'v')}"/><path d="M-18 -116 Q0 -108 18 -116" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`;
  };
  A.crownOnly = (i) => `<g transform="translate(${i === 7 ? -36 : 0} ${i === 3 ? 205 : i === 7 ? 204 : i === 6 ? 220 : 232})">${crown(i)}</g>`;
  A.wingsOnly = (k, c) => `<g transform="translate(0 112)">${wings(k, c)}</g>`;

  /* ---------- unicorn ---------- */
  A.MUD = [[-40, -150], [20, -118], [-78, -122], [52, -168]];
  A.unicorn = (u) => {
    const c = D.MANES[u.mane || 0].c;
    const acc = u.acc || [];
    const mine = (K.save && K.save.data && K.save.data.unicorn) || {};   // most places pass only the mane and what Sparkle wears
    const coat = at(D.UNI_COATS, u.coat != null ? u.coat : mine.coat).hex, far = K.look.dark(coat, 0.3);
    const horn = at(D.UNI_HORNS, u.horn != null ? u.horn : mine.horn).hex;
    const B = G(coat, 'b');
    const lock = (d, w, col, o = 1) => `<path class="mane-lock" d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${o}"/>`;
    const tail = lock('M-98 -168 Q-162 -160 -154 -96 Q-148 -50 -174 -18', 23, c[0]) + lock('M-100 -178 Q-180 -150 -168 -90 Q-162 -48 -192 -36', 15, c[2], 0.95) + lock('M-96 -160 Q-140 -140 -136 -86 Q-134 -44 -150 -8', 15, c[4], 0.95) +
      lock('M-98 -172 Q-168 -154 -160 -94 Q-154 -50 -182 -28', 8, c[1]) + lock('M-96 -164 Q-150 -148 -144 -90 Q-140 -48 -160 -14', 8, c[3]) + lock('M-100 -170 Q-150 -158 -146 -110', 6, c[5]) +
      '<path d="M-104 -160 Q-150 -150 -148 -100" stroke="#fff" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>';
    let mane = '';
    for (let i = 0; i < 7; i++) {
      const t = i / 6, x = K.lerp(98, 40, t), y = K.lerp(-298, -176, t);
      mane += lock(`M${x.toFixed(0)} ${y.toFixed(0)} q${(-30 - 6 * t).toFixed(0)} 4 ${(-36 - 4 * t).toFixed(0)} ${(40 + 6 * t).toFixed(0)} q-2 22 ${(-18 + 4 * t).toFixed(0)} ${(36 - 6 * t).toFixed(0)}`, 19 - 5 * t, c[i % 6]);
    }
    mane += '<path d="M92 -292 q-28 6 -32 40 M72 -252 q-28 6 -32 40" stroke="#fff" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>';
    const leg = (x, cls, isFar) => `<g class="leg ${cls}"><path d="M${x - 15} -124 Q${x - 18} -84 ${x - 10} -66 L${x - 11} -20 H${x + 11} L${x + 10} -66 Q${x + 18} -84 ${x + 15} -124Z" fill="${G(isFar ? far : coat, 'h')}"/>
      <path d="M${x - 12} -22 H${x + 12} L${x + 14} -1 H${x - 14}Z" fill="${isFar ? '#d49a26' : 'url(#gGold)'}"/>${isFar ? '' : `<ellipse cx="${x - 4}" cy="-13" rx="5" ry="2.200" fill="#fff" opacity=".7"/>`}</g>`;
    const wing = acc[4] ? `<g class="uwing"><ellipse cx="-52" cy="-238" rx="74" ry="32" transform="rotate(-38 -52 -238)" fill="${G('#ffffff', 'b')}"/>
      <ellipse cx="-40" cy="-220" rx="58" ry="25" transform="rotate(-28 -40 -220)" fill="${G('#ffe6f3', 'b')}"/>
      <ellipse cx="-26" cy="-204" rx="42" ry="18" transform="rotate(-16 -26 -204)" fill="${G('#ece2ff', 'b')}"/></g>` : '';
    return `<g class="uni-art">
      <ellipse cx="-6" cy="2" rx="140" ry="17" fill="#3d2466" opacity=".3"/>
      ${wing}
      <g class="tail">${tail}</g>
      ${leg(-50, 'b', true)}${leg(84, 'a', true)}
      <path d="M-104 -150 C-112 -196 -64 -208 -10 -204 C40 -202 84 -196 104 -164 C116 -130 96 -92 56 -84 C10 -76 -50 -78 -84 -92 C-104 -104 -100 -130 -104 -150Z" fill="${B}"/>
      <ellipse cx="-14" cy="-186" rx="62" ry="13" fill="#fff" opacity=".5"/><ellipse cx="10" cy="-92" rx="80" ry="12" fill="${far}" opacity=".3"/>
      <path d="${A.star(13)}" transform="translate(-66 -158)" fill="url(#gGold)" stroke="#c9871e" stroke-width="1.2"/>
      ${leg(-74, 'a', false)}${leg(60, 'b', false)}
      ${acc[3] ? `<path d="M-56 -194 Q-4 -214 44 -196 L40 -146${A.scallop(40, -52, -146, 5, 12)} Z" fill="${G('#ff9ec7', 'v')}"/><path d="M-50 -192 Q-4 -208 40 -194" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
        <path d="${A.heart(1)}" transform="translate(-6 -170)" fill="#fff"/>${[-42, -18, 6, 30].map((x) => `<circle cx="${x}" cy="-200" r="3" fill="#ffe08a"/>`).join('')}` : ''}
      <path d="M48 -172 C60 -216 80 -252 100 -278 L144 -248 C130 -222 118 -190 110 -140 C92 -134 64 -146 48 -172Z" fill="${B}"/>
      <g class="mane">${mane}</g>
      ${acc[1] ? `<path d="M64 -204 Q94 -176 128 -210" stroke="url(#gGold)" stroke-width="5" fill="none"/><path d="${A.star(11)}" transform="translate(96 -184)" fill="url(#gGold)" stroke="#c9871e" stroke-width="1.5"/>` : ''}
      <g class="head">
        <path d="M92 -280 C88 -306 96 -324 104 -320 C110 -310 110 -294 106 -282Z" fill="${B}"/>
        <path d="M96 -284 C95 -300 99 -312 103 -309 C106 -300 105 -292 103 -286Z" fill="#ffb6d3"/>
        <path d="M100 -292 C126 -304 154 -290 164 -264 C180 -258 192 -246 188 -228 C184 -212 166 -206 148 -211 C126 -210 98 -220 86 -246 C80 -266 86 -282 100 -292Z" fill="${B}"/>
        <ellipse cx="164" cy="-234" rx="23" ry="19" transform="rotate(-12 164 -234)" fill="#fff0f6" opacity="${coat === '#ffffff' ? 0.9 : 0.5}"/>
        <ellipse cx="176" cy="-242" rx="3" ry="4" fill="#d989ad" data-flat="1"/>
        <path class="mouth" d="M152 -222 Q163 -214 175 -222" stroke="#c96a94" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <path class="mouth-open" d="M152 -224 Q164 -206 177 -224Z" fill="#e57aa0" data-flat="1"/>
        <g class="eyes"><ellipse cx="122" cy="-262" rx="10" ry="13" fill="${INK}" data-flat="1"/><ellipse cx="122" cy="-259" rx="5.800" ry="7" fill="${G('#8a57b8', 'ir')}"/><circle cx="125" cy="-267" r="4" fill="#fff" data-flat="1"/><circle cx="118.500" cy="-256" r="1.900" fill="#fff" opacity=".9"/>
          <path d="M113 -271 l-9 -6 M112 -264 l-10 -2 M117 -275 l-5 -9" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/></g>
        <path class="eyes-happy" d="M111 -260 Q122 -274 133 -260" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="142" cy="-240" rx="13" ry="8" fill="url(#gCheek)"/>
        <path d="M108 -290 Q120 -326 132 -366 Q134 -326 128 -288Z" fill="${G(horn, 'h')}" stroke="${sh(horn, -0.25)}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M112 -302 Q120 -305 128 -298 M116 -317 Q122 -320 129 -313 M120 -332 Q125 -335 130 -329 M124 -346 Q128 -349 131 -344" stroke="#fff" stroke-width="2.4" fill="none" opacity=".85" stroke-linecap="round"/>
        ${lock('M106 -296 q-18 -6 -26 14 q-4 12 4 20', 13, c[0])}${lock('M114 -292 q-4 18 -22 24', 10, c[1])}
        ${acc[2] ? [[96, -290, 0], [108, -300, 1], [124, -298, 2], [138, -290, 3]].map(([x, y, j]) => `<g transform="translate(${x} ${y})">${A.flowerHead(['#ff9ec7', '#fff08a', '#c9a6ff', '#9fd2ff'][j], 8, false)}</g>`).join('') : ''}
        ${acc[0] ? `<g transform="translate(84 -282) rotate(-20)"><path d="M0 0 L-20 -13 Q-25 0 -20 13Z M0 0 L20 -13 Q25 0 20 13Z" fill="${G('#ff8fb8', 'b')}"/><circle r="6" fill="${G('#ff6fa8', 'b')}"/></g>` : ''}
      </g>
      <g class="tangles" opacity="${u.messy ? 1 : 0}">
        <path d="M58 -258 c14 -26 40 4 14 12 c-26 8 -8 -30 12 -18 c16 10 -6 26 -16 16" stroke="${sh(c[0], -0.25)}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M36 -206 c18 -18 34 10 10 14 c-22 4 -2 -26 14 -12" stroke="${sh(c[3], -0.25)}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M-118 -120 c-20 -10 -6 -30 8 -16 c12 12 -18 22 -20 4" stroke="${sh(c[2], -0.25)}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M70 -300 l-14 -18 M80 -296 l-4 -22 M52 -280 l-20 -8" stroke="${sh(c[1], -0.2)}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g class="mud">${A.MUD.map(([x, y], i) => `<g data-i="${i}" transform="translate(${x} ${y})" opacity="${(u.mud || []).includes(i) ? 1 : 0}">
        <circle r="17" fill="#c49a78"/><circle cx="13" cy="7" r="10" fill="#c49a78"/><circle cx="-12" cy="9" r="8" fill="#c49a78"/><circle cx="-4" cy="-6" r="5" fill="#d8b596"/></g>`).join('')}</g>
    </g>`;
  };

  /* ---------- bunny chef (Chef Biscuit) ---------- */
  A.bunny = (hat = true) => `
    <ellipse cx="0" cy="0" rx="50" ry="10" fill="#3d2466" opacity=".28"/>
    <ellipse cx="-20" cy="-6" rx="18" ry="9" fill="#fff" stroke="#e5dcef" stroke-width="2"/><ellipse cx="20" cy="-6" rx="18" ry="9" fill="#fff" stroke="#e5dcef" stroke-width="2"/>
    <ellipse cx="0" cy="-54" rx="42" ry="50" fill="#fff" stroke="#e5dcef" stroke-width="2.5"/>
    <path d="M-28 -78 H28 L32 -18 Q0 -4 -32 -18Z" fill="#ffd1e8" stroke="#f0a8c8" stroke-width="2"/>
    <path d="${A.heart(0.8)}" transform="translate(0 -40)" fill="#ff9ec7"/>
    <ellipse cx="-40" cy="-66" rx="11" ry="18" transform="rotate(25 -40 -66)" fill="#fff" stroke="#e5dcef" stroke-width="2"/>
    <ellipse cx="40" cy="-66" rx="11" ry="18" transform="rotate(-25 40 -66)" fill="#fff" stroke="#e5dcef" stroke-width="2"/>
    <ellipse cx="-17" cy="-176" rx="12" ry="36" transform="rotate(-12 -17 -176)" fill="#fff" stroke="#e5dcef" stroke-width="2.5"/>
    <ellipse cx="-17" cy="-176" rx="6" ry="26" transform="rotate(-12 -17 -176)" fill="#ffd1e8"/>
    <path d="M14 -150 C20 -190 40 -206 52 -196 C58 -186 40 -170 26 -146Z" fill="#fff" stroke="#e5dcef" stroke-width="2.5"/>
    <circle cx="0" cy="-122" r="42" fill="#fff" stroke="#e5dcef" stroke-width="2.5"/>
    ${hat ? `<path d="M-30 -150 Q-48 -170 -30 -184 Q-26 -204 -6 -198 Q8 -214 24 -198 Q46 -200 40 -178 Q50 -160 30 -150Z" fill="#fff" stroke="#d8cbe8" stroke-width="2.5"/><rect x="-30" y="-158" width="60" height="14" rx="5" fill="#fff" stroke="#d8cbe8" stroke-width="2.5"/>` : ''}
    <g class="eyes"><circle cx="-15" cy="-126" r="6.500" fill="${INK}" data-flat="1"/><circle cx="15" cy="-126" r="6.500" fill="${INK}" data-flat="1"/><circle cx="-13" cy="-129" r="2.400" fill="#fff"/><circle cx="17" cy="-129" r="2.400" fill="#fff"/></g>
    <path class="eyes-happy" d="M-22 -124 Q-15 -133 -8 -124 M8 -124 Q15 -133 22 -124" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <path d="M-5 -113 L5 -113 L0 -107Z" fill="#ff8fb8"/>
    <path class="mouth" d="M-8 -103 Q-4 -98 0 -104 Q4 -98 8 -103" stroke="#a0607a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path class="mouth-open" d="M-7 -104 Q0 -92 7 -104Z" fill="#e57aa0"/>
    <ellipse class="mouth-sad" cx="0" cy="-100" rx="3.600" ry="4.200" fill="#e57aa0" stroke="#a0607a" stroke-width="2" data-flat="1"/>
    <path class="sad-brows" d="M-22 -140 Q-15 -145 -8 -141 M22 -140 Q15 -145 8 -141" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="-27" cy="-108" rx="9" ry="6" fill="url(#gCheek)"/><ellipse cx="27" cy="-108" rx="9" ry="6" fill="url(#gCheek)"/>
    <path d="M-20 -112 L-40 -116 M-20 -108 L-40 -104 M20 -112 L40 -116 M20 -108 L40 -104" stroke="#e5dcef" stroke-width="2" stroke-linecap="round"/>`;
})();
