/* Shared pieces for the newer Fun Town places:
   T.swatches()  a row of color buttons
   T.row()       a row of picture buttons (with pages)
   T.seek()      a look-and-find place: wipe the covers away (grass, dirt, clouds, dust) or shine a light in the dark
   A.zoo()       extra animals drawn like the pets (rhino, elephant, giraffe, frog, wolf, reindeer, caterpillar, duck, worm, beetle ...) */
(function () {
  const A = K.art, I = A.icons, T = K.town, sh = K.shade;

  T.COL = [['pink', '#ff7fb2'], ['red', '#ff5a6e'], ['orange', '#ff9a4a'], ['yellow', '#ffd23f'], ['green', '#6fd08a'], ['blue', '#6cb6ff'], ['purple', '#b48cf2'], ['white', '#ffffff']];
  T.swatches = (root, v, y, fn, o = {}) => {
    const cols = o.colors || T.COL, r = o.r || (v.tall ? 54 : 32), gap = o.gap || r * 2.5, x0 = (o.x || 600) - ((cols.length - 1) * gap) / 2;
    return cols.map(([name, c], k) => K.button(root, x0 + k * gap, y, `<circle r="34" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="4"/>`, () => { K.voice.say(name); fn(c, name, k); }, { r }));
  };
  T.row = (root, v, y, items, fn, o = {}) => {
    const r = o.r || (v.tall ? 70 : 42), per = o.per || (v.tall ? 5 : 9), gap = o.gap || (v.tall ? 190 : 108), g = K.g('', root);
    let page = 0, sel = o.sel === undefined ? -1 : o.sel;
    const pages = Math.ceil(items.length / per);
    const draw = () => {
      g.innerHTML = '';
      const list = items.slice(page * per, page * per + per), x0 = (o.x || 600) - ((list.length - 1) * gap) / 2;
      list.forEach((it, i) => {
        const k = page * per + i;
        const b = K.button(g, x0 + i * gap, y, it.art, () => { sel = k; if (it.word && o.say !== false) K.voice.say(it.word); draw(); fn(it, k); }, { r, fill: k === sel ? 'url(#gBtnGold)' : it.fill });
        if (o.words && it.word) K.g(A.label(it.word, v.tall ? 30 : 18), b, { transform: `translate(0 ${r + (v.tall ? 38 : 24)})`, 'pointer-events': 'none' });
      });
      if (pages > 1) {
        K.button(g, v.tall ? 70 : 56, y, I.arrowL, () => { page = (page + pages - 1) % pages; draw(); }, { r: r * 0.66, fill: 'url(#gBtnLilac)' });
        K.button(g, v.tall ? 1130 : 1144, y, I.arrowR, () => { page = (page + 1) % pages; draw(); }, { r: r * 0.66, fill: 'url(#gBtnLilac)' });
      }
    };
    draw();
    return { g, set: (k) => { sel = k; page = Math.max(0, Math.floor(k / per)); draw(); } };
  };
  /** Big buttons along the bottom for the things to do in a place. list: [[icon, word, fn, fill]] */
  T.bar = (root, v, list, o = {}) => {
    const y = o.y || (v.tall ? v.bot - 170 : 728), gap = v.tall ? Math.min(230, 1000 / list.length) : 124, x0 = (o.x || 600) - ((list.length - 1) * gap) / 2;
    return list.map(([icon, word, fn, fill], k) => T.btn(root, v, x0 + k * gap, y, icon, v.tall || o.words ? word : '', fn, { r: v.tall ? 74 : 44, fill }));
  };

  /* ---------- look and find ---------- */
  T.seek = (root, v, cfg) => {
    const tall = v.tall, cs = tall ? 1.7 : 1, dark = cfg.cover === 'dark';
    const X0 = 60, X1 = 1140, Y0 = tall ? v.top + 330 : 200, Y1 = tall ? v.bot - 220 : 770;
    T.bg(root, cfg.bg ? cfg.bg(v, Y0, Y1) : '', cfg.fill);
    const thingG = K.g('', root), coverG = K.g('', root, { 'pointer-events': 'none' }), topG = K.g('', root, { 'pointer-events': 'none' });
    const n = Math.min(cfg.n || 8, cfg.things.length), cols = tall ? 2 : 4, rows = Math.ceil(n / cols);
    const things = K.shuffle(cfg.things).slice(0, n).map((t, k) => {
      const c = k % cols, r = Math.floor(k / cols), ts = cs * (t.s || 1) * (cfg.s || 1);
      const x = X0 + 90 + ((c + 0.5 + K.rand(-0.2, 0.2)) * (X1 - X0 - 180)) / cols, y = Y0 + 70 * cs + ((r + 0.55 + K.rand(-0.16, 0.16)) * (Y1 - Y0 - 110 * cs)) / rows;
      const el = K.g(`<g class="in">${t.art}</g>`, thingG); K.place(el, x, y, ts);
      return { t, x, y, el, found: false };
    });
    const R = (cfg.r || 1) * (tall ? 150 : 92);
    let covers = [], hole = [];
    if (dark) {
      K.g(`<defs><mask id="mSeek"><rect x="-900" y="-1500" width="3000" height="3800" fill="#fff"/><circle class="h" r="${R * 1.15}" cx="-999" cy="-999" fill="#000"/></mask>
        <radialGradient id="gSeek"><stop offset=".55" stop-color="#fff6c8" stop-opacity="0"/><stop offset="1" stop-color="#fff6c8" stop-opacity=".45"/></radialGradient></defs>
        <rect x="-900" y="-1500" width="3000" height="3800" fill="${cfg.dark || '#0b1030'}" opacity=".95" mask="url(#mSeek)"/><circle class="h" r="${R * 1.15}" cx="-999" cy="-999" fill="url(#gSeek)"/>`, coverG);
      hole = Array.from(coverG.querySelectorAll('.h'));
    } else {
      const g = tall ? 150 : 88;
      for (let y = Y0, row = 0; y <= Y1 + 10; y += g * 0.86, row++) for (let x = X0 - 20 + ((row % 2) * g) / 2; x <= X1 + 30; x += g) {
        const cx = x + K.rand(-14, 14), cy = y + K.rand(-12, 12), el = K.look.plainly(() => K.g(cfg.coverArt(covers.length), coverG)); // hundreds of these: flat colours
        K.place(el, cx, cy, cs * K.rand(0.95, 1.2)); covers.push({ x: cx, y: cy, el });
        K.look.freeze(el); // a sky full of the same cloud: every cloud shows one shared picture
      }
    }
    const hit = K.el('rect', { x: -900, y: -1500, width: 3000, height: 3800, fill: '#fff', opacity: 0 }, root);
    T.back(root, v);
    const cap = T.caption(root, v), setN = T.banner(root, v, '');
    const cur = K.g(cfg.cursor || '', topG); K.place(cur, -999, -999);
    let nFound = 0, lastS = 0;
    const find = (th) => {
      th.found = true; nFound++; setN(`${nFound} of ${n}`);
      if (dark) { topG.insertBefore(th.el, cur); th.el.insertAdjacentHTML('afterbegin', `<circle r="74" fill="url(#gGlow)"/>`); }
      K.replay(th.el.querySelector('.in'), 'pop', 600); K.audio.sfx('chime'); K.fx.sparkle(th.x, th.y, { n: 12, spread: 80 });
      T.word(v, th.t.word, th.x, th.y - 110 * cs);
      if (cfg.onFind) cfg.onFind(th, nFound);
      if (nFound === n) K.wait(1900).then(() => {
        K.audio.sfx('fanfare'); K.fx.confetti(50, 600, v.top); cap(cfg.done || 'You found them all!'); T.daily(cfg.key, 2, 600, v.M);
        T.btn(root, v, tall ? 1050 : 1130, tall ? v.bot - 150 : 720, I.again, tall ? 'again' : '', () => K.go(K.curName), { r: tall ? 70 : 44, fill: 'url(#gBtnMint)' });
      });
    };
    const at = (p) => {
      const x = p.x, y = p.y - (tall ? 90 : 50);
      K.place(cur, x, y, cs * (cfg.cs || 1));
      if (dark) { hole.forEach((h) => { h.setAttribute('cx', x.toFixed(0)); h.setAttribute('cy', y.toFixed(0)); }); things.forEach((th) => { if (!th.found && K.dist(x, y, th.x, th.y) < R * 0.62) find(th); }); return; }
      let any = false;
      covers = covers.filter((c) => { if (K.dist(x, y, c.x, c.y) > R) return true; c.el.remove(); any = true; return false; });
      if (!any) return;
      const now = performance.now(); if (now - lastS > 160) { lastS = now; K.audio.sfx(cfg.sfx || 'swoosh'); }
      things.forEach((th) => { if (!th.found && !covers.some((c) => K.dist(c.x, c.y, th.x, th.y) < R * 0.66)) find(th); });
    };
    K.drag(hit, {
      start: (p) => { at(p); }, move: (p) => at(p),
      tap: (p) => {
        const th = things.filter((q) => q.found).sort((a, b) => K.dist(p.x, p.y, a.x, a.y) - K.dist(p.x, p.y, b.x, b.y))[0];
        if (!th || K.dist(p.x, p.y, th.x, th.y) > 120 * cs) return;
        K.replay(th.el.querySelector('.in'), 'pop', 500);
        const f = [].concat(th.t.facts || []); if (f.length) cap(K.pick(f)); else T.word(v, th.t.word, th.x, th.y - 110 * cs);
      },
    });
    setN(`0 of ${n}`); K.hintOnce(cfg.key, cfg.hint);
    return { things, at, cap };
  };

  /* ---------- extra animals (feet at 0,0, facing right, about the size of a pet) ---------- */
  const eye = (x, y, r = 5) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#3a2a44"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.45}" r="${r * 0.4}" fill="#fff"/>`;
  const shadow = (rx = 46) => `<ellipse cx="0" cy="0" rx="${rx}" ry="7" fill="#5a3d7a" opacity=".14"/>`;
  const legs = (xs, c, h = 20, w = 13) => xs.map((x) => `<rect x="${x - w / 2}" y="${-h}" width="${w}" height="${h}" rx="${w / 2.2}" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="2"/>`).join('');
  const cheek = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="4.2" fill="url(#gCheek)"/>`;
  const ZOO = {
    rhino: (c) => `${shadow(54)}${legs([-34, -16, 12, 30], sh(c, -0.1), 22, 15)}<path d="M-52 -40 q-10 6 -8 18" stroke="${sh(c, -0.25)}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="-6" cy="-40" rx="48" ry="27" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3"/><ellipse cx="30" cy="-66" rx="6" ry="10" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="2.5"/>
      <path d="M22 -62 Q48 -70 62 -50 Q70 -34 60 -24 Q44 -14 24 -24Z" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M56 -50 Q64 -76 72 -82 Q72 -60 66 -44Z" fill="#fff8ec" stroke="#d9c8b0" stroke-width="2" stroke-linejoin="round"/><path d="M46 -58 l5 -13 l5 13Z" fill="#fff8ec" stroke="#d9c8b0" stroke-width="2" stroke-linejoin="round"/>
      ${eye(44, -46, 4.5)}${cheek(38, -36)}<path d="M52 -28 q6 4 10 -2" stroke="#7a4a5a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    elephant: (c) => `${shadow(54)}${legs([-36, -18, 8, 26], sh(c, -0.08), 24, 17)}<path d="M-52 -50 q-10 8 -6 24" stroke="${sh(c, -0.25)}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="-8" cy="-46" rx="46" ry="31" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3"/><circle cx="34" cy="-58" r="26" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3"/>
      <path d="M52 -52 Q74 -44 68 -16 Q66 -6 58 -10" stroke="${sh(c, -0.22)}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M52 -52 Q74 -44 68 -16 Q66 -6 58 -10" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round"/>
      <ellipse cx="16" cy="-58" rx="17" ry="23" fill="${sh(c, 0.18)}" stroke="${sh(c, -0.22)}" stroke-width="3"/><ellipse cx="15" cy="-58" rx="9" ry="14" fill="#ffc2d6" opacity=".7"/>
      <path d="M50 -40 q6 8 0 14" stroke="#fff8ec" stroke-width="5" fill="none" stroke-linecap="round"/>${eye(42, -62, 4.5)}${cheek(40, -50)}`,
    giraffe: (c) => { const sp = sh(c, -0.28); return `${shadow(46)}${legs([-30, -16, 8, 22], c, 40, 11)}<path d="M-42 -62 q-10 10 -6 26" stroke="${sp}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M6 -58 L24 -150 L46 -146 L34 -50Z" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-8" cy="-58" rx="38" ry="23" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3"/>
      ${[[-28, -62, 8], [-10, -50, 7], [-12, -70, 6], [8, -60, 7], [22, -90, 6], [28, -112, 5.5], [32, -132, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${sp}" opacity=".8"/>`).join('')}
      <path d="M30 -166 V-182 M42 -166 V-182" stroke="${sh(c, -0.22)}" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="-184" r="4.5" fill="${sp}"/><circle cx="42" cy="-184" r="4.5" fill="${sp}"/>
      <ellipse cx="22" cy="-160" rx="6" ry="9" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="2" transform="rotate(-30 22 -160)"/>
      <path d="M24 -164 Q42 -174 58 -160 Q66 -150 58 -142 Q40 -136 26 -146Z" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="56" cy="-150" rx="8" ry="7" fill="${sh(c, 0.35)}"/>
      ${eye(42, -156, 4)}${cheek(44, -146)}<path d="M52 -146 q4 3 7 -1" stroke="#7a4a5a" stroke-width="2" fill="none" stroke-linecap="round"/>`; },
    frog: (c) => `${shadow(42)}<path d="M-30 -14 Q-52 -22 -46 -2 H-22 M30 -14 Q52 -22 46 -2 H22" fill="${sh(c, -0.1)}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="0" cy="-24" rx="36" ry="24" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3"/><ellipse cx="0" cy="-14" rx="22" ry="12" fill="${sh(c, 0.5)}"/>
      ${[-15, 15].map((x) => `<circle cx="${x}" cy="-46" r="13" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3"/><circle cx="${x}" cy="-47" r="8" fill="#fff"/>${eye(x, -46, 4.5)}`).join('')}
      <path d="M-16 -26 Q0 -14 16 -26" stroke="#3f6a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/>${cheek(-24, -26)}${cheek(24, -26)}<path d="M-12 -2 h-10 M12 -2 h10" stroke="${sh(c, -0.25)}" stroke-width="5" stroke-linecap="round"/>`,
    wolf: (c, howl) => `${shadow(46)}${legs([-30, -18, 12, 24], sh(c, -0.08), 22, 10)}<path d="M-40 -42 Q-70 -50 -64 -16 Q-52 -26 -38 -30Z" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="-6" cy="-38" rx="38" ry="19" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3"/><ellipse cx="6" cy="-30" rx="20" ry="9" fill="${sh(c, 0.55)}"/>
      <g transform="rotate(${howl ? -38 : 0} 26 -44)"><path d="M18 -68 l4 -18 l12 14Z M34 -70 l10 -16 l6 18Z" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="34" cy="-54" r="19" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3"/><path d="M42 -58 L70 -50 Q72 -44 66 -42 L44 -40Z" fill="${sh(c, 0.55)}" stroke="${sh(c, -0.22)}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="69" cy="-48" r="3.6" fill="#3a2a44"/>${howl ? `<path d="M36 -58 q5 -4 10 0" stroke="#3a2a44" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="58" cy="-40" rx="5" ry="3" fill="#7a4a5a"/>` : `${eye(40, -58, 4)}<path d="M52 -42 q6 3 10 -1" stroke="#7a4a5a" stroke-width="2" fill="none" stroke-linecap="round"/>`}${cheek(34, -46)}</g>`,
    reindeer: (c) => `${shadow(44)}${legs([-28, -16, 10, 22], sh(c, -0.12), 32, 9)}<circle cx="-42" cy="-46" r="7" fill="#fff"/>
      <path d="M10 -50 L24 -84 L42 -78 L30 -40Z" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-6" cy="-46" rx="36" ry="19" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3"/>
      <ellipse cx="18" cy="-46" rx="12" ry="14" fill="${sh(c, 0.55)}"/><path d="M-22 -62 Q0 -70 14 -60" stroke="#e0507a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-4" cy="-60" r="4" fill="#ffd166"/>
      <path d="M28 -96 q-8 -20 -18 -22 M24 -108 q-2 -12 4 -18 M36 -98 q4 -20 16 -24 M40 -110 q8 -6 8 -16" stroke="#a87e5a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="22" cy="-92" rx="5" ry="9" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="2" transform="rotate(-40 22 -92)"/>
      <path d="M22 -96 Q40 -104 54 -92 Q62 -84 56 -76 Q40 -70 26 -78Z" fill="${c}" stroke="${sh(c, -0.22)}" stroke-width="3" stroke-linejoin="round"/><circle cx="58" cy="-84" r="6.5" fill="#ff4d5e"/><circle cx="56" cy="-86" r="2" fill="#fff" opacity=".8"/>
      ${eye(40, -90, 4)}${cheek(42, -80)}`,
    caterpillar: (c) => `${shadow(60)}${[-48, -26, -4, 18].map((x, k) => `<path d="M${x - 5} -4 v6 M${x + 7} -4 v6" stroke="${sh(c, -0.35)}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${-22 - (k % 2) * 5}" r="19" fill="${k % 2 ? sh(c, 0.3) : c}" stroke="${sh(c, -0.25)}" stroke-width="3"/>`).join('')}
      <path d="M36 -56 q-2 -16 -10 -20 M48 -56 q4 -16 12 -18" stroke="${sh(c, -0.35)}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="26" cy="-77" r="4" fill="#ff7fb2"/><circle cx="61" cy="-75" r="4" fill="#ff7fb2"/>
      <circle cx="42" cy="-34" r="24" fill="${sh(c, 0.15)}" stroke="${sh(c, -0.25)}" stroke-width="3"/>${eye(36, -38, 4.5)}${eye(52, -38, 4.5)}<path d="M36 -26 Q44 -18 52 -26" stroke="#7a4a5a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${cheek(28, -28)}${cheek(58, -28)}`,
    duck: (c) => `${shadow(40)}<path d="M-6 -2 h14 M14 -2 h12" stroke="#ff9a3c" stroke-width="6" stroke-linecap="round"/><path d="M-44 -30 Q-58 -52 -40 -50 Q-20 -60 12 -46 Q40 -30 20 -10 Q-20 2 -40 -14Z" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-26 -32 Q-6 -44 14 -30 Q-4 -16 -26 -32Z" fill="${sh(c, -0.1)}" stroke="${sh(c, -0.25)}" stroke-width="2.5"/><circle cx="24" cy="-58" r="20" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3"/>
      <path d="M40 -60 Q58 -58 58 -52 Q50 -46 40 -50Z" fill="#ff9a3c" stroke="#e07a1e" stroke-width="2.5" stroke-linejoin="round"/>${eye(30, -62, 4.5)}${cheek(26, -52)}`,
    butterfly: (c) => `${shadow(40)}<g transform="translate(0 -46)"><g class="flutter">${[-1, 1].map((d) => `<path d="M${d * 4} -4 Q${d * 46} -64 ${d * 62} -18 Q${d * 60} 6 ${d * 6} 6Z" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/><path d="M${d * 6} 8 Q${d * 50} 12 ${d * 42} 40 Q${d * 20} 50 ${d * 4} 20Z" fill="${sh(c, 0.3)}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/><circle cx="${d * 40}" cy="-22" r="8" fill="#fff" opacity=".8"/><circle cx="${d * 26}" cy="26" r="6" fill="#fff" opacity=".8"/>`).join('')}</g>
      <ellipse cx="0" cy="6" rx="8" ry="30" fill="#6d4a92"/><circle cx="0" cy="-28" r="11" fill="#6d4a92"/><path d="M-4 -38 q-8 -14 -14 -14 M4 -38 q8 -14 14 -14" stroke="#6d4a92" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-4" cy="-29" r="2.4" fill="#fff"/><circle cx="4" cy="-29" r="2.4" fill="#fff"/></g>`,
    worm: (c) => `<path d="M-40 -8 Q-28 -30 -12 -12 Q2 4 16 -14 Q26 -26 38 -18" stroke="${sh(c, -0.25)}" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M-40 -8 Q-28 -30 -12 -12 Q2 4 16 -14 Q26 -26 38 -18" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/>${eye(34, -22, 3.5)}${eye(42, -18, 3.5)}<path d="M36 -12 q4 3 7 0" stroke="#7a4a5a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    beetle: (c) => `<path d="M-22 -4 l-10 8 M0 -2 v10 M22 -4 l10 8 M-22 -30 l-10 -8 M22 -30 l10 -8" stroke="#3a2a44" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="0" cy="-18" rx="28" ry="20" fill="${c}" stroke="${sh(c, -0.3)}" stroke-width="3"/><path d="M0 -38 V2" stroke="${sh(c, -0.3)}" stroke-width="2.5"/><ellipse cx="-10" cy="-26" rx="8" ry="4" fill="#fff" opacity=".5"/>
      <circle cx="0" cy="-40" r="12" fill="#3a2a44"/><circle cx="-4" cy="-42" r="2.6" fill="#fff"/><circle cx="4" cy="-42" r="2.6" fill="#fff"/><path d="M-6 -50 q-6 -8 -12 -8 M6 -50 q6 -8 12 -8" stroke="#3a2a44" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    rolypoly: (c) => `<ellipse cx="0" cy="-16" rx="34" ry="18" fill="${c}" stroke="${sh(c, -0.3)}" stroke-width="3"/>${[-20, -10, 0, 10, 20].map((x) => `<path d="M${x} -33 Q${x + 4} -16 ${x} 1" stroke="${sh(c, -0.3)}" stroke-width="2" fill="none"/>`).join('')}${eye(24, -20, 3)}<path d="M30 -30 q8 -8 12 -6" stroke="${sh(c, -0.3)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>${[-18, -6, 6, 18].map((x) => `<path d="M${x} 0 v6" stroke="${sh(c, -0.3)}" stroke-width="3" stroke-linecap="round"/>`).join('')}`,
    mole: (c) => `<ellipse cx="0" cy="-22" rx="34" ry="24" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3"/><ellipse cx="26" cy="-22" rx="14" ry="10" fill="#ffd6c2"/><circle cx="38" cy="-24" r="5" fill="#ff8fa8"/><path d="M12 -30 q4 -4 8 0" stroke="#3a2a44" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M8 -4 l8 8 l4 -8 l6 8 l2 -10Z M-24 -4 l6 8 l4 -8 l6 8 l2 -10Z" fill="#ffd6c2" stroke="#e0a890" stroke-width="2" stroke-linejoin="round"/>${cheek(20, -14)}`,
    spider: (c) => `${shadow(50)}${[-1, 1].map((d) => [0, 1, 2, 3].map((k) => `<path d="M${d * 20} ${-34 + k * 5} Q${d * (46 + k * 4)} ${-66 + k * 16} ${d * (56 + k * 3)} ${-8 - (3 - k) * 4}" stroke="${sh(c, -0.3)}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')).join('')}
      <ellipse cx="0" cy="-30" rx="32" ry="26" fill="${c}" stroke="${sh(c, -0.3)}" stroke-width="3"/><path d="${A.heart(1)}" transform="translate(0 -26)" fill="#ff9ec7"/><circle cx="0" cy="-58" r="20" fill="${sh(c, 0.12)}" stroke="${sh(c, -0.3)}" stroke-width="3"/>
      ${[-8, 8].map((x) => `<circle cx="${x}" cy="-62" r="6.5" fill="#fff"/>${eye(x, -61, 3.6)}`).join('')}<path d="M-7 -50 Q0 -44 7 -50" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>${cheek(-14, -52)}${cheek(14, -52)}<path d="M-14 -76 q4 -8 12 -4 M2 -80 q8 -6 12 2" fill="none" stroke="#ff7fb2" stroke-width="4" stroke-linecap="round"/>`,
    fish: (c) => `<path d="M-30 0 L-52 -18 V18Z" fill="${sh(c, -0.12)}" stroke="${sh(c, -0.3)}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="36" ry="22" fill="${c}" stroke="${sh(c, -0.3)}" stroke-width="3"/><path d="M-6 -20 q10 -14 22 -6" fill="${sh(c, -0.12)}" stroke="${sh(c, -0.3)}" stroke-width="2.5"/><path d="M-4 4 q-10 8 -2 14" stroke="${sh(c, -0.3)}" stroke-width="2.5" fill="none"/>${eye(20, -6, 4.5)}<path d="M26 6 q5 3 8 -1" stroke="#7a4a5a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  };
  A.zoo = (type, c, opt) => `<g class="pet-art">${ZOO[type](c, opt)}</g>`;
  A.ZOO = ZOO;
  /** Any animal by name: the newer drawings first, then the pets. */
  T.animal = (type, c, opt) => (ZOO[type] ? A.zoo(type, c, opt) : A.pet(type, c || A.PET_TYPES[type].colors[0]));
})();
