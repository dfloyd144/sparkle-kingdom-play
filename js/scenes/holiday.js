/* Holidays: the Christmas tree (make ornaments and hang them), Christmas Eve (stockings, sleep, Santa, the sun, presents),
   Halloween (pick costumes, then trick-or-treat and share the candy). Also the blow-up decorations for the new house. */
(function () {
  const A = K.art, I = A.icons, T = K.town, sh = K.shade;
  const COLS = T.COL.map((c) => c[1]);

  /* ---------- the tree (0,0 is the bottom of the trunk, the top is at -440) ---------- */
  const SHAPES = {
    ball: (c) => `<circle r="20" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3"/><ellipse cx="-7" cy="-8" rx="6" ry="4" fill="#fff" opacity=".6"/>`,
    star: (c) => `<path d="${A.star(25)}" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/>`,
    heart: (c) => `<path d="M0 21 C-36 -5 -20 -30 0 -13 C20 -30 36 -5 0 21Z" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/>`,
    bell: (c) => `<circle cy="17" r="6" fill="#ffd166" stroke="#e6a52e" stroke-width="2"/><path d="M-20 14 Q-17 -20 0 -22 Q17 -20 20 14Z" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/>`,
    drop: (c) => `<path d="M0 -25 Q20 0 0 23 Q-20 0 0 -25Z" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-5" cy="-4" rx="3.5" ry="7" fill="#fff" opacity=".55"/>`,
    cane: (c) => `<path d="M-8 22 V-8 A10 10 0 0 1 12 -8" stroke="${sh(c, -0.25)}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-8 22 V-8 A10 10 0 0 1 12 -8" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-8 22 V-8 A10 10 0 0 1 12 -8" stroke="${c}" stroke-width="10" fill="none" stroke-dasharray="7 8"/>`,
  };
  const SHAPE_IDS = Object.keys(SHAPES);
  const PATS = ['', `<path d="M-11 -4 H11 M-9 6 H9" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".9"/>`, `${[[-8, -4], [7, -6], [0, 7]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#fff" opacity=".9"/>`).join('')}`, `${A.sparkle4(-6, -3, 7, '#fff')}${A.sparkle4(7, 6, 5, '#fff')}`];
  const PAT_WORDS = ['plain', 'stripes', 'dots', 'sparkles'];
  const orn = (o) => `<path d="M0 -36 V-22" stroke="#b9a6d6" stroke-width="2.5"/><circle cy="-38" r="4" fill="none" stroke="#e6b84a" stroke-width="2.5"/>${(SHAPES[o.s] || SHAPES.ball)(COLS[o.c] || COLS[0])}${o.s === 'cane' ? '' : PATS[o.p] || ''}`;
  const treeW = (y) => (y < -300 ? ((y + 440) / 140) * 90 : y < -170 ? 56 + ((y + 300) / 130) * 84 : 96 + ((y + 170) / 154) * 104);
  const onTree = (x, y) => y > -425 && y < -8 && Math.abs(x) < treeW(y) - 6;
  const xt = () => { const s = T.state('xtree', { items: [], lights: true }); if (!Array.isArray(s.items)) s.items = []; return s; };
  const treeArt = (withOrn, s = xt()) => {
    return `<ellipse cx="0" cy="30" rx="170" ry="18" fill="#5a3d7a" opacity=".12"/><rect x="-22" y="-22" width="44" height="52" rx="6" fill="url(#gWood)"/>
      <path d="M0 -440 L-90 -300 H-56 L-140 -170 H-96 L-200 -16 Q0 14 200 -16 L96 -170 H140 L56 -300 H90Z" fill="#3f9a6a" stroke="#2f7a52" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-56 -300 Q0 -284 56 -300 M-96 -170 Q0 -150 96 -170" stroke="#2f7a52" stroke-width="5" fill="none" opacity=".6"/>
      <g class="lights" display="${s.lights ? '' : 'none'}">${[[-300, 52], [-170, 92], [-44, 178]].map(([y, w], r) => `<path d="M${-w} ${y} Q0 ${y + 34} ${w} ${y}" stroke="#2f7a52" stroke-width="3" fill="none"/>${Array.from({ length: 5 + r * 2 }, (_, k) => { const t = k / (4 + r * 2), x = -w + t * 2 * w, yy = y + 34 * 2 * t * (1 - t) * 1; return `<circle cx="${x.toFixed(0)}" cy="${(yy + 6).toFixed(0)}" r="7" fill="${['#ff4d79', '#ffd166', '#9fd2ff', '#c9a6ff', '#7fd8a8'][(k + r) % 5]}" class="twinkle" style="animation-delay:-${((k * 0.37) % 2).toFixed(2)}s"/>`; }).join('')}`).join('')}</g>
      <g transform="translate(0 -452)"><circle r="46" fill="url(#gGlow)"/><path d="${A.star(34)}" fill="url(#gGold)" stroke="#f0a930" stroke-width="3" stroke-linejoin="round"/></g>
      ${withOrn ? s.items.map((o) => `<g transform="translate(${o.x} ${o.y})">${orn(o)}</g>`).join('') : ''}`;
  };
  const room = (v, wall = '#ffe9d6', floor = '#d9b08a', f = 0.64) => { const FY = v.tall ? v.Y(f) : 610; return [FY, `<rect x="-900" y="${FY}" width="3000" height="2600" fill="${floor}"/><rect x="-900" y="${FY}" width="3000" height="${v.tall ? 22 : 14}" fill="#fff" opacity=".8"/>`, wall]; };

  K.scenes.xtree = {
    enter(root) {
      const v = T.view(), tall = v.tall, XT = xt(), [FY, bg, wall] = room(v, '#ffe9d6', '#d9b08a', 0.56);
      T.bg(root, bg, wall);
      const TX = tall ? 600 : 360, TY = FY + (tall ? 60 : 50), k = tall ? Math.min(2.1, (TY - v.top - 300) / 500) : 0.98;
      const tree = K.g(treeArt(false), root, { transform: `translate(${TX} ${TY}) scale(${k})` });
      const ornG = K.g('', root, { transform: `translate(${TX} ${TY}) scale(${k})` });
      const loc = (p) => ({ x: Math.round((p.x - TX) / k), y: Math.round((p.y - TY) / k) });
      T.back(root, v);
      const C = T.cast(root, v, { band: tall ? [FY + 110, FY + 200] : [680, 760], xs: tall ? [90, 1110] : [600, 1150], s: tall ? 0.95 : 0.5, maxPets: 2 });
      const say = () => { const n = XT.items.length; K.fx.number(n, TX, TY - 480 * k, { sayText: n === 1 ? 'One ornament!' : `${n} ornaments!` }); };
      const hang = (o, el) => {
        K.drag(el, {
          start: () => { ornG.appendChild(el); },
          move: (p, dx, dy, moved) => { if (!moved) return; const q = loc(p); o.x = q.x; o.y = q.y + 20; el.setAttribute('transform', `translate(${o.x} ${o.y}) scale(1.15)`); },
          end: () => {
            if (!onTree(o.x, o.y)) { XT.items.splice(XT.items.indexOf(o), 1); el.remove(); K.fx.poof(TX + o.x * k, TY + o.y * k); K.voice.say('Back in the box!'); } else { el.setAttribute('transform', `translate(${o.x} ${o.y})`); K.audio.sfx('pop'); }
            K.save.write();
          },
          tap: () => { K.replay(el.firstChild, 'pop', 500); K.audio.sfx('jingle'); T.word(v, `${T.COL[o.c][0]} ${o.s === 'cane' ? 'candy cane' : o.s}`, TX + o.x * k, TY + o.y * k - 90 * k, { size: tall ? 60 : 38 }); },
        });
      };
      const add = (o) => { const el = K.g(`<g>${orn(o)}</g>`, ornG, { transform: `translate(${o.x} ${o.y})` }); hang(o, el); return el; };
      XT.items.forEach(add);
      /* ---------- the ornament maker ---------- */
      const cur = { s: 'ball', c: 0, p: 0 };
      const px = tall ? 1010 : 945, py = tall ? v.bot - 360 : 218, ps = tall ? 3.2 : 1.8;
      K.g(`<circle r="${ps * 34}" fill="#fff" stroke="#ffc2e2" stroke-width="6" opacity=".95"/>`, root, { transform: `translate(${px} ${py})`, 'pointer-events': 'none' });
      const prev = K.g('', root, { class: 'btn' });
      const show = () => { prev.innerHTML = `<g class="in">${orn(cur)}</g><circle r="34" cy="-6" fill="#fff" opacity="0"/>`; K.place(prev, px, py + 8 * ps, ps); };
      const place = (x, y) => {
        if (XT.items.length >= 60) { K.voice.say('The tree is so full! Drag one off the tree to make room.'); return; }
        const o = { s: cur.s, c: cur.c, p: cur.p, x, y }; XT.items.push(o); K.save.write();
        const el = add(o); K.replay(el.firstChild, 'pop', 500); K.audio.sfx('sparkle'); K.fx.sparkle(TX + x * k, TY + y * k, { n: 12, spread: 70 }); say(); C.cheer(); K.emit('decorate', { t: 'ornament' });
        if (XT.items.length % 5 === 0) T.daily('xtree' + XT.items.length, 1, TX, TY - 200 * k);
      };
      const spot = () => { for (let i = 0; i < 40; i++) { const y = K.irand(-400, -30), x = Math.round(K.rand(-1, 1) * (treeW(y) - 20)); if (!XT.items.some((o) => K.dist(o.x, o.y, x, y) < 44)) return [x, y]; } return [K.irand(-60, 60), K.irand(-300, -60)]; };
      let ghost = null;
      K.drag(prev, {
        move: (p, dx, dy, moved) => { if (!moved) return; if (!ghost) { ghost = K.g(orn(cur), K.layers.fx, { 'pointer-events': 'none' }); K.audio.sfx('pop'); } K.place(ghost, p.x, p.y - 30 * k, k * 1.15); },
        end: (p) => { if (!ghost) return; ghost.remove(); ghost = null; const q = loc({ x: p.x, y: p.y - 10 * k }); if (onTree(q.x, q.y)) place(q.x, q.y); else K.voice.say('Drag it onto the tree!'); },
        tap: () => { const [x, y] = spot(); place(x, y); },
      });
      show();
      T.row(root, v, tall ? v.bot - 560 : 330, SHAPE_IDS.map((s) => ({ id: s, word: s === 'cane' ? 'candy cane' : s, art: `<g transform="scale(1.25)">${SHAPES[s]('#ff7fb2')}</g>` })), (it) => { cur.s = it.id; show(); }, { per: 6, gap: tall ? 180 : 72, r: tall ? 70 : 32, x: tall ? 600 : 945, sel: 0 });
      T.row(root, v, tall ? v.bot - 360 : 410, PATS.map((p, i) => ({ word: PAT_WORDS[i], art: `<circle r="24" fill="#c9a6ff" stroke="#9a7fe0" stroke-width="3"/><g transform="scale(1.3)">${p}</g>` })), (it, i) => { cur.p = i; show(); }, { per: 4, gap: tall ? 180 : 80, r: tall ? 70 : 32, x: tall ? 420 : 945, sel: 0 });
      T.swatches(root, v, tall ? v.bot - 170 : 486, (c, name, i) => { cur.c = i; show(); }, { x: tall ? 600 : 945, r: tall ? 54 : 22, gap: tall ? 135 : 50 });
      const lights = tree.querySelector('.lights');
      T.btn(root, v, tall ? 1060 : 730, tall ? v.top + 330 : 218, I.lights || I.star, tall ? 'lights' : '', () => { XT.lights = !XT.lights; lights.setAttribute('display', XT.lights ? '' : 'none'); K.save.write(); K.audio.sfx('jingle'); T.word(v, XT.lights ? 'lights on' : 'lights off', TX, TY - 300 * k); }, { r: tall ? 66 : 36, fill: 'url(#gBtnGold)' });
      K.hintOnce('xtree', 'Make an ornament! Pick a shape, a pattern and a color. Then tap it, or drag it onto the Christmas tree.');
    },
  };

  /* ---------- Christmas Eve ---------- */
  const stocking = (c, letter, full) => `${full ? `<g transform="translate(-2 -44) rotate(-12)">${SHAPES.cane('#ff4d79')}</g><path d="${A.star(10)}" transform="translate(14 -34)" fill="#ffd166"/>` : ''}<path d="M-18 -30 H18 V16 Q34 22 32 38 Q28 52 6 50 Q-18 50 -18 30Z" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3" stroke-linejoin="round"/><rect x="-22" y="-36" width="44" height="18" rx="7" fill="#fff" stroke="#e6e0f0" stroke-width="2"/><text y="14" text-anchor="middle" font-size="26" fill="#fff">${letter}</text>`;
  const present = (c, open) => `<rect x="-34" y="-44" width="68" height="46" rx="6" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="3"/><rect x="-7" y="-44" width="14" height="46" fill="#fff" opacity=".85"/>${open ? '' : `<g class="lid"><rect x="-40" y="-58" width="80" height="18" rx="6" fill="${sh(c, 0.2)}" stroke="${sh(c, -0.25)}" stroke-width="3"/><path d="M0 -58 C-22 -84 -28 -56 0 -58 C28 -56 22 -84 0 -58Z" fill="#fff" stroke="#e6e0f0" stroke-width="2"/></g>`}`;
  const SANTA = `<ellipse cx="0" cy="0" rx="74" ry="11" fill="#5a3d7a" opacity=".16"/><path d="M-70 -150 Q-120 -120 -104 -40 Q-70 -20 -50 -60Z" fill="#b08a5a" stroke="#8a6a42" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-46" y="-24" width="38" height="24" rx="9" fill="#3a2a44"/><rect x="8" y="-24" width="38" height="24" rx="9" fill="#3a2a44"/><path d="M-62 -134 Q-78 -44 -58 -22 H58 Q78 -44 62 -134Z" fill="#e8384f" stroke="#b8243a" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-66" y="-40" width="132" height="20" rx="10" fill="#fff"/><rect x="-66" y="-96" width="132" height="16" fill="#3a2a44"/><rect x="-14" y="-100" width="28" height="24" rx="4" fill="#ffd166" stroke="#e6a52e" stroke-width="3"/>
    <path d="M-58 -128 Q-92 -104 -84 -72" stroke="#e8384f" stroke-width="26" stroke-linecap="round" fill="none"/><circle cx="-84" cy="-66" r="15" fill="#fff"/><path d="M58 -128 Q92 -104 84 -72" stroke="#e8384f" stroke-width="26" stroke-linecap="round" fill="none"/><circle cx="84" cy="-66" r="15" fill="#fff"/>
    <circle cx="0" cy="-176" r="46" fill="#fde2d1" stroke="#e8b89a" stroke-width="3"/><path d="M-46 -176 Q-52 -108 0 -98 Q52 -108 46 -176 Q30 -146 0 -152 Q-30 -146 -46 -176Z" fill="#fff" stroke="#e6e0f0" stroke-width="3"/>
    <path d="M-24 -154 Q-10 -166 0 -157 Q10 -166 24 -154 Q10 -146 0 -152 Q-10 -146 -24 -154Z" fill="#fff" stroke="#e6e0f0" stroke-width="2"/><circle cx="0" cy="-166" r="8" fill="#ff9a9a"/>
    <ellipse cx="-17" cy="-184" rx="5" ry="6.5" fill="#3a2a44"/><ellipse cx="17" cy="-184" rx="5" ry="6.5" fill="#3a2a44"/><circle cx="-15" cy="-186" r="2" fill="#fff"/><circle cx="19" cy="-186" r="2" fill="#fff"/><ellipse cx="-30" cy="-168" rx="9" ry="6" fill="url(#gCheek)"/><ellipse cx="30" cy="-168" rx="9" ry="6" fill="url(#gCheek)"/>
    <path d="M-48 -196 Q-40 -258 30 -254 Q62 -248 76 -212 L50 -202 Q20 -218 -48 -196Z" fill="#e8384f" stroke="#b8243a" stroke-width="4" stroke-linejoin="round"/><rect x="-54" y="-208" width="108" height="22" rx="11" fill="#fff"/><circle cx="78" cy="-206" r="14" fill="#fff"/>`;
  const TOYS = [['teddy bear', I.teddy], ['ball', I.ball], ['book', I.book], ['crown', I.crown], ['wand', I.wand], ['rocket', I.rocket], ['bells', I.bells], ['tea set', I.teapot], ['unicorn', I.unicorn]];
  const SURPRISE = [['candy cane', `<g transform="scale(1.6)">${SHAPES.cane('#ff4d79')}</g>`], ['star', `<path d="${A.star(34)}" fill="url(#gGold)" stroke="#f0a930" stroke-width="3"/>`], ['orange', `<circle r="30" fill="#ff9a3c" stroke="#e07a1e" stroke-width="3"/><path d="M0 -30 q6 -10 14 -8" stroke="#3f9a6a" stroke-width="5" fill="none" stroke-linecap="round"/>`], ['cookie', I.cookie], ['bell', `<g transform="scale(1.6)">${SHAPES.bell('#ffd166')}</g>`], ['heart', `<g transform="scale(1.5)">${SHAPES.heart('#ff7fb2')}</g>`], ['apple', I.apple]];

  K.scenes.xeve = {
    enter(root) {
      const v = T.view(), tall = v.tall, S = K.save.data, n = S.looks.length, [FY, bg] = room(v, '#3b3470', '#8a6a52'), cs = tall ? 1.5 : 1;
      const WIN = tall ? { x: 600, y: v.top + 470, s: 1.7 } : { x: 610, y: 300, s: 1 }, FP = tall ? { x: 330, y: FY - 300 } : { x: 250, y: 430 }, TR = tall ? { x: 900, y: FY + 40, k: 1.5 } : { x: 965, y: 650, k: 0.86 };
      const wall = T.bg(root, bg, '#3b3470').firstChild;
      const sky = K.g(`<rect x="-110" y="-130" width="220" height="230" rx="18" fill="#1c2452" class="sk"/>${[[-70, -90], [60, -100], [-30, -40], [80, -20], [-80, 20]].map(([x, y]) => `<circle class="st" cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join('')}
        <g class="orb" transform="translate(30 -50)"><circle r="56" fill="url(#gGlow)"/><circle r="30" fill="#fff6c8" stroke="#e6d38a" stroke-width="3"/><circle cx="-8" cy="-6" r="6" fill="#efe2a0"/><circle cx="10" cy="8" r="4" fill="#efe2a0"/></g>
        <rect x="-110" y="-130" width="220" height="230" rx="18" fill="none" stroke="#fff" stroke-width="14"/><path d="M0 -130 V100 M-110 -14 H110" stroke="#fff" stroke-width="8"/><rect x="-126" y="96" width="252" height="18" rx="8" fill="#fff"/>`, root, { transform: `translate(${WIN.x} ${WIN.y}) scale(${WIN.s})`, class: 'btn' });
      K.g(`<rect x="-190" y="-10" width="380" height="${tall ? 320 : 200}" fill="#c9705a" stroke="#9a5040" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${-180 + (i % 4) * 92 + (Math.floor(i / 4) % 2) * 30}" y="${14 + Math.floor(i / 4) * 54}" width="60" height="20" rx="4" fill="#fff" opacity=".18"/>`).join('')}
        <path d="M-90 ${tall ? 310 : 190} V90 A90 80 0 0 1 90 90 V${tall ? 310 : 190}Z" fill="#3a2a44"/><g transform="translate(0 ${tall ? 300 : 180})"><g class="bob"><path d="M-44 0 Q-50 -50 -14 -76 Q-10 -44 4 -56 Q30 -90 28 -40 Q52 -30 44 0Z" fill="#ff9a3c"/><path d="M-22 0 Q-22 -30 0 -44 Q22 -24 22 0Z" fill="#ffd23f"/></g></g>
        <rect x="-210" y="-34" width="420" height="30" rx="8" fill="#f4e2c8" stroke="#c9a888" stroke-width="4"/>`, root, { transform: `translate(${FP.x} ${FP.y}) scale(${cs})` });
      K.g(treeArt(true), root, { transform: `translate(${TR.x} ${TR.y}) scale(${TR.k})` });
      const giftG = K.g('', root), stockG = K.g('', root);
      T.back(root, v);
      const cap = T.caption(root, v);
      const C = T.cast(root, v, { band: tall ? [FY + 160, FY + 330] : [690, 770], xs: [110, 1090], s: tall ? 1.05 : 0.5, pets: false, wander: false });
      const hookX = (i) => FP.x + (i - (n - 1) / 2) * Math.min(64, 360 / n) * cs, hookY = FP.y + 26 * cs, ss = cs * 0.72;
      const giftAt = (i) => [TR.x - (tall ? 130 : 0) + (i - (n - 1) / 2) * Math.min(86, 400 / n) * TR.k, TR.y + (30 + (i % 2) * 26) * TR.k];
      const basket = K.g(`<g transform="scale(${cs * 1.5})">${I.basket}</g>`, root, { transform: `translate(${tall ? 600 : 560} ${tall ? FY + 60 : 620})`, class: 'btn' });
      const st = [], gifts = [];
      let step = 'hang', hung = 0, filled = 0, opened = 0, santa = null;
      const hangNext = () => {
        if (step !== 'hang' || hung >= n) return;
        const i = hung++, c = COLS[i % 7], el = K.g(`<g class="in">${stocking(c, (S.names[i] || '?')[0])}</g>`, stockG), b = [tall ? 600 : 560, tall ? FY + 20 : 590];
        st[i] = { el, c, full: false, open: false };
        K.audio.sfx('pop'); K.tween(450, (t) => K.place(el, K.lerp(b[0], hookX(i), t), K.lerp(b[1], hookY, t) - Math.sin(t * Math.PI) * 90 * cs, ss)).then(() => { K.fx.number(i + 1, hookX(i), hookY - 70 * cs, { sayText: i === 0 ? `One stocking, for ${S.names[i]}.` : `${i + 1} stockings.` }); });
        K.tap(el, () => openStocking(i));
        if (hung === n) { basket.remove(); K.wait(1500).then(() => { step = 'bed'; cap('All the stockings are hung. Time for bed! Tap the moon.', { keep: true }); }); }
      };
      K.tap(basket, hangNext);
      const lie = (a, k) => {
        const per = tall ? 3 : 4, r = Math.floor(k / per), inRow = Math.min(per, n - r * per);
        a.busy = true; a.stop(); a.setPos(600 + ((k % per) - (inRow - 1) / 2) * (tall ? 330 : 250), (tall ? FY + 300 : 716) + r * (tall ? 130 : 46));
        a.flipG.setAttribute('transform', 'translate(140 -30) rotate(-90)');
        a.z = K.g(`<text x="-150" y="-90" font-size="50" fill="#fff" opacity=".9" class="bob" style="animation-delay:-${k * 0.3}s">z</text>`, a.root, { 'pointer-events': 'none' });
      };
      K.tap(sky, () => {
        if (step === 'bed') {
          step = 'night'; cap('Good night, princesses. Sweet dreams.'); K.audio.sfx('chime');
          C.girls.forEach((a, k) => K.wait(k * 160).then(() => lie(a, k)));
          K.wait(3200).then(() => {
            if (K.scenes[K.curName] !== K.scenes.xeve) return;
            santa = new K.Actor(root, 1500, tall ? FY + 90 : 652, tall ? 1.25 : 0.62); santa.anim.innerHTML = SANTA; K.audio.sfx('jingle');
            santa.walkTo(tall ? 620 : 600, santa.y, tall ? 380 : 260).then(() => { step = 'santa'; cap('Shh! Santa is here. Tap Santa to fill each stocking.', { keep: true }); });
            K.tap(santa.root, fill);
          });
        } else if (step === 'dawn') {
          step = 'open'; K.audio.sfx('fanfare'); wall.setAttribute('fill', '#ffe9d6'); sky.querySelector('.sk').setAttribute('fill', '#9fd8ff'); sky.querySelectorAll('.st').forEach((e) => e.remove());
          sky.querySelector('.orb').innerHTML = `<g transform="scale(.62)">${A.sun()}</g>`;
          C.girls.forEach((a, k) => K.wait(k * 140).then(() => { if (a.z) a.z.remove(); a.busy = false; a.place(); a.happy(); a.play('a-jump', 700); }));
          cap('Good morning! Merry Christmas! Tap the stockings and the presents to open them.', { keep: true });
        } else { K.audio.sfx('chime'); T.word(v, step === 'open' ? 'sun' : 'moon', WIN.x, WIN.y - 170 * WIN.s); }
      });
      const fill = () => {
        if (step !== 'santa' || filled >= n) return;
        const i = filled++; santa.happy(); santa.play('a-hop', 450); K.audio.sfx('jingle');
        T.toss(`<g transform="scale(.7)">${present(COLS[(i + 3) % 7])}</g>`, santa.x, santa.y - 120 * santa.s, hookX(i), hookY, cs, 500).then(() => { st[i].full = true; st[i].el.firstChild.innerHTML = stocking(st[i].c, (S.names[i] || '?')[0], true); K.replay(st[i].el.firstChild, 'pop', 500); K.fx.number(i + 1, hookX(i), hookY - 80 * cs, { say: true }); });
        if (filled < n) return;
        step = 'gifts';
        K.wait(1200).then(() => { cap('Ho ho ho! Now the presents under the tree.'); for (let j = 0; j < n; j++) K.wait(j * 380).then(() => { const [x, y] = giftAt(j), el = K.g(`<g class="in">${present(COLS[(j * 3 + 1) % 7])}</g>`, giftG); gifts[j] = { el, open: false }; K.tap(el, () => openGift(j)); K.audio.sfx('pop'); K.tween(450, (t) => K.place(el, K.lerp(santa.x, x, t), K.lerp(santa.y - 100, y, t) - Math.sin(t * Math.PI) * 120, cs * 0.9)); }); return K.wait(n * 380 + 900); })
          .then(() => { cap('Merry Christmas! Bye bye, Santa!'); K.audio.sfx('jingle'); return santa.walkTo(1600, santa.y, tall ? 420 : 300); })
          .then(() => { santa.root.remove(); step = 'dawn'; sky.querySelector('.orb').innerHTML = `<g class="bob"><g transform="scale(.62)">${A.sun()}</g></g>`; cap('The night is over. Tap the sun to wake everyone up!', { keep: true }); });
      };
      const done = () => { if (++opened < n * 2) return; K.wait(1600).then(() => { K.fx.confetti(60, 600, v.top); cap('What a wonderful Christmas morning!'); T.daily('xeve', 3, 600, v.M); C.cheer(); T.btn(root, v, tall ? 1050 : 1130, tall ? v.bot - 150 : 720, I.again, tall ? 'again' : '', () => K.go('xeve'), { r: tall ? 70 : 44, fill: 'url(#gBtnMint)' }); }); };
      const pop = (word, art, x, y, who) => { const e = K.g(`<g class="pop-in"><circle r="60" fill="url(#gGlow)"/>${art}</g>`, K.layers.fx, { 'pointer-events': 'none' }); K.tween(1700, (t) => K.place(e, x, y - (60 + t * 130) * cs, cs * 1.1), 'out').then(() => e.remove()); T.word(v, word, x, y - 290 * cs, { sayText: `${word}, for ${S.names[who]}!`, size: tall ? 60 : 40 }); K.audio.sfx('sparkle'); const a = C.girls[who]; if (a) { a.happy(); a.play('a-jump', 700); } };
      const openStocking = (i) => {
        const s = st[i]; if (step !== 'open' || !s) { if (s) { K.replay(s.el.firstChild, 'pop', 400); T.word(v, S.names[i], hookX(i), hookY - 90 * cs); } return; }
        if (s.open) { K.replay(s.el.firstChild, 'pop', 400); return; }
        s.open = true; s.el.firstChild.innerHTML = stocking(s.c, (S.names[i] || '?')[0]); const [w, art] = SURPRISE[i % SURPRISE.length]; pop(w, art, hookX(i), hookY, i); done();
      };
      const openGift = (j) => {
        const g = gifts[j]; if (step !== 'open' || !g || g.open) { if (g) K.replay(g.el.firstChild, 'pop', 400); return; }
        g.open = true; const lid = g.el.querySelector('.lid'), [x, y] = giftAt(j);
        K.tween(500, (t) => lid.setAttribute('transform', `translate(${t * 40} ${-t * 70}) rotate(${t * 40})`)).then(() => lid.remove()); const [w, art] = TOYS[(j * 4 + 1) % TOYS.length]; pop(w, art, x, y, j); done();
      };
      K.hintOnce('xeve', 'It is Christmas Eve! Tap the basket to hang a stocking for each princess.');
    },
  };

  /* ---------- Halloween: costumes ---------- */
  const COS = {
    pumpkin: ['pumpkin', `<ellipse cx="0" cy="-66" rx="72" ry="60" fill="#ff9a3c" stroke="#e07a1e" stroke-width="4"/><path d="M-30 -122 Q-44 -66 -30 -10 M30 -122 Q44 -66 30 -10 M0 -126 V-6" stroke="#e07a1e" stroke-width="3" fill="none"/><path d="M-30 -84 l10 -16 l10 16Z M10 -84 l10 -16 l10 16Z" fill="#6b3a1e"/><path d="M-30 -52 Q0 -26 30 -52 Q0 -40 -30 -52Z" fill="#6b3a1e"/><path d="M-10 -226 q4 -22 20 -22 l2 12 q-10 0 -10 12Z" fill="#3f9a6a" stroke="#2f7a52" stroke-width="3"/>`],
    cat: ['cat', `<path d="M-44 -196 L-40 -240 L-12 -212Z M44 -196 L40 -240 L12 -212Z" fill="#3a2a44" stroke="#22172b" stroke-width="3" stroke-linejoin="round"/><path d="M-36 -206 L-36 -226 L-22 -212Z M36 -206 L36 -226 L22 -212Z" fill="#ff9ec7"/><path d="M-14 -150 h-26 M-14 -144 l-24 8 M14 -150 h26 M14 -144 l24 8" stroke="#3a2a44" stroke-width="2.5" stroke-linecap="round"/><circle cx="0" cy="-152" r="5" fill="#ff7fb2"/><path d="M60 -20 Q110 -30 96 -90" stroke="#3a2a44" stroke-width="12" fill="none" stroke-linecap="round"/>`],
    witch: ['friendly witch', `<ellipse cx="0" cy="-208" rx="78" ry="14" fill="#6d4a92" stroke="#4a2c6a" stroke-width="3"/><path d="M-46 -210 Q-10 -250 14 -306 Q26 -250 46 -210Z" fill="#7a54a8" stroke="#4a2c6a" stroke-width="3" stroke-linejoin="round"/><rect x="-46" y="-226" width="92" height="14" fill="#ffd166"/><path d="${A.star(10)}" transform="translate(4 -262)" fill="#ffd166"/><path d="M96 -40 V-150" stroke="#a87e5a" stroke-width="7" stroke-linecap="round"/><path d="M82 -30 h28 l6 34 h-40Z" fill="#e6b84a" stroke="#b8862e" stroke-width="3"/>`],
    fairy: ['fairy', `${[-1, 1].map((d) => `<path d="M${d * 26} -120 Q${d * 110} -200 ${d * 120} -116 Q${d * 110} -80 ${d * 30} -100Z M${d * 28} -98 Q${d * 100} -90 ${d * 92} -44 Q${d * 60} -30 ${d * 26} -84Z" fill="#dff4ff" stroke="#9fd2ff" stroke-width="3" opacity=".85" stroke-linejoin="round"/>`).join('')}<path d="M90 -70 V-150" stroke="#e6b84a" stroke-width="5" stroke-linecap="round"/><path d="${A.star(16)}" transform="translate(90 -160)" fill="#ffd166" stroke="#e6a52e" stroke-width="2"/>`],
    bee: ['bee', `<ellipse cx="0" cy="-66" rx="62" ry="56" fill="#ffd23f" stroke="#e0a81e" stroke-width="4"/><path d="M-58 -86 Q0 -74 58 -86 M-62 -56 Q0 -42 62 -56 M-52 -26 Q0 -14 52 -26" stroke="#3a2a44" stroke-width="14" fill="none"/><path d="M-16 -214 q-10 -30 -24 -30 M16 -214 q10 -30 24 -30" stroke="#3a2a44" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-42" cy="-246" r="7" fill="#ffd23f"/><circle cx="42" cy="-246" r="7" fill="#ffd23f"/>${[-1, 1].map((d) => `<ellipse cx="${d * 78}" cy="-110" rx="30" ry="18" fill="#fff" opacity=".8" stroke="#cfe6ff" stroke-width="2" transform="rotate(${d * 24} ${d * 78} -110)"/>`).join('')}`],
    ghost: ['silly ghost', `<path d="M-72 0 Q-80 -230 0 -244 Q80 -230 72 0 Q54 -18 36 0 Q18 -18 0 0 Q-18 -18 -36 0 Q-54 -18 -72 0Z" fill="#fff" stroke="#d9d1e6" stroke-width="4" stroke-linejoin="round"/><ellipse cx="-22" cy="-168" rx="10" ry="14" fill="#3a2a44"/><ellipse cx="22" cy="-168" rx="10" ry="14" fill="#3a2a44"/><circle cx="-19" cy="-173" r="3.5" fill="#fff"/><circle cx="25" cy="-173" r="3.5" fill="#fff"/><path d="M-16 -134 Q0 -118 16 -134" stroke="#3a2a44" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="-38" cy="-148" rx="10" ry="6" fill="url(#gCheek)"/><ellipse cx="38" cy="-148" rx="10" ry="6" fill="url(#gCheek)"/>`],
    dino: ['dinosaur', `<path d="M-56 -150 Q-64 -230 0 -234 Q64 -230 56 -150 Q40 -200 0 -204 Q-40 -200 -56 -150Z" fill="#7fd8a8" stroke="#4fa87a" stroke-width="4" stroke-linejoin="round"/>${[-28, 0, 28].map((x) => `<path d="M${x - 10} -228 l10 -22 l10 22Z" fill="#ffd166" stroke="#e6a52e" stroke-width="2"/>`).join('')}<circle cx="-30" cy="-214" r="6" fill="#fff"/><circle cx="30" cy="-214" r="6" fill="#fff"/><path d="M60 -30 Q120 -20 124 -70 Q100 -60 70 -70Z" fill="#7fd8a8" stroke="#4fa87a" stroke-width="4" stroke-linejoin="round"/>`],
    hero: ['superhero', `<path d="M-30 -126 Q-110 -80 -96 -10 Q-60 -30 -36 -20Z M30 -126 Q110 -80 96 -10 Q60 -30 36 -20Z" fill="#ff5a6e" stroke="#c93a52" stroke-width="4" stroke-linejoin="round"/><path d="M-46 -176 Q-24 -188 0 -176 Q24 -188 46 -176 Q24 -158 0 -168 Q-24 -158 -46 -176Z" fill="#6cb6ff" stroke="#3f86d0" stroke-width="3"/><path d="${A.star(15)}" transform="translate(0 -104)" fill="#ffd166" stroke="#e6a52e" stroke-width="2"/>`],
    astro: ['astronaut', `<circle cx="0" cy="-170" r="66" fill="#dff4ff" opacity=".35" stroke="#fff" stroke-width="8"/><path d="M-40 -208 Q-20 -226 4 -222" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/><rect x="-50" y="-112" width="100" height="16" rx="8" fill="#c9d6e8" stroke="#8a9ab8" stroke-width="3"/><rect x="-18" y="-94" width="36" height="24" rx="5" fill="#6cb6ff" stroke="#3f86d0" stroke-width="3"/>`],
    uni: ['unicorn', `<path d="M-12 -220 L0 -286 L12 -220Z" fill="url(#gGold)" stroke="#e6a52e" stroke-width="3" stroke-linejoin="round"/><path d="M-36 -206 l-8 -30 l22 16Z M36 -206 l8 -30 l-22 16Z" fill="#fff" stroke="#e2d6f5" stroke-width="3" stroke-linejoin="round"/>${['#ff9ec7', '#ffd166', '#9fd2ff', '#c9a6ff'].map((c, k) => `<path d="M${58 + k * 5} ${-60 + k * 8} Q${118 + k * 4} ${-70 + k * 10} ${104 + k * 6} ${-4}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}`],
  };
  const COS_IDS = Object.keys(COS);
  const hw = () => { const s = T.state('hween', { cos: {}, candy: 0 }); if (!s.cos || typeof s.cos !== 'object') s.cos = {}; return s; };
  const dress = (a, id) => { const old = a.anim.querySelector('.cos'); if (old) old.remove(); if (COS[id]) K.g(COS[id][1], a.anim, { class: 'cos' }); };
  const night = (v, FY) => `<rect x="-900" y="-1500" width="3000" height="${FY + 1500}" fill="url(#gNight)"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 137) % 1400 - 100}" cy="${v.top + ((i * 71) % Math.max(200, FY - v.top - 260))}" r="${2 + (i % 3)}" fill="#fff" class="twinkle" style="animation-delay:-${(i % 7) * 0.3}s"/>`).join('')}<g transform="translate(${v.tall ? 960 : 1040} ${v.top + (v.tall ? 330 : 100)}) scale(${v.tall ? 1.5 : 0.8})">${A.picture('MOON')}</g><rect x="-900" y="${FY}" width="3000" height="2600" fill="#5a4a86"/><rect x="-900" y="${FY}" width="3000" height="${v.tall ? 26 : 16}" fill="#8a7ab8"/>`;

  K.scenes.halloween = {
    noCare: true,
    enter(root) {
      const v = T.view(), tall = v.tall, H = hw(), FY = tall ? v.Y(0.52) : 520;
      T.bg(root, night(v, FY), '#2a2350');
      T.back(root, v);
      const set = T.banner(root, v, 'Tap a princess. Then pick her costume.');
      let sel = null;
      const C = T.cast(root, v, { band: tall ? [FY + 30, FY + 200] : [540, 600], pets: false, wander: false, s: tall ? 1.1 : 0.68, tap: (a) => pick(a) });
      C.girls.forEach((a) => dress(a, H.cos[a.i]));
      const ring = K.g(`<g class="bob"><path d="M-22 -20 H22 L0 14Z" fill="#ffd166" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>`, root, { 'pointer-events': 'none' });
      const pick = (a) => { sel = a; K.audio.sfx('pop'); a.play('a-hop', 450); set(`${a.name}'s costume`); K.voice.say(a.name); };
      K.every(() => { if (sel) K.place(ring, sel.x, sel.y - 320 * sel.s, tall ? 1.6 : 1); });
      const items = COS_IDS.map((id) => ({ id, word: COS[id][0], art: `<g transform="translate(0 ${id === 'pumpkin' || id === 'bee' ? 30 : id === 'ghost' ? 52 : id === 'fairy' || id === 'hero' ? 44 : 84}) scale(${id === 'ghost' ? 0.42 : 0.46})">${COS[id][1]}</g>` }));
      T.row(root, v, tall ? v.bot - 520 : 700, items, (it) => { H.cos[sel.i] = it.id; dress(sel, it.id); K.save.write(); sel.happy(); sel.play('a-twirl', 900); K.fx.sparkle(sel.x, sel.y - 130 * sel.s, { n: 12, spread: 80 }); C.say(sel, K.pick(['Boo!', 'I love it!', 'Happy Halloween!'])); }, { per: tall ? 5 : 10, gap: tall ? 190 : 92, r: tall ? 76 : 40 });
      T.bar(root, v, [[I.again, 'none', () => { delete H.cos[sel.i]; dress(sel, null); K.save.write(); }], [I.candy ? I.candy : I.door, 'trick or treat', () => { K.voice.say('Trick or treat!'); K.wait(700).then(() => K.go('treat')); }, 'url(#gBtnGold)']], tall ? {} : { x: 1010, y: 250, words: true });
      pick(C.me);
      K.hintOnce('halloween', 'Happy Halloween! Tap a princess, then pick her costume. When everyone is ready, tap the door to go trick or treating.');
    },
  };

  /* ---------- blow-up decorations (also in the new house tray) ---------- */
  const blow = (inner) => `<ellipse cx="0" cy="44" rx="44" ry="8" fill="#5a3d7a" opacity=".18"/><g class="bob">${inner}</g>`;
  T.BLOW = [
    { id: 'bPumpkin', word: 'pumpkin blow-up', art: blow(`<ellipse cx="0" cy="6" rx="46" ry="38" fill="#ff9a3c" stroke="#e07a1e" stroke-width="4"/><path d="M-18 -28 Q-28 6 -18 42 M18 -28 Q28 6 18 42" stroke="#e07a1e" stroke-width="3" fill="none"/><path d="M-22 -4 l8 -12 l8 12Z M6 -4 l8 -12 l8 12Z" fill="#6b3a1e"/><path d="M-20 14 Q0 32 20 14 Q0 22 -20 14Z" fill="#6b3a1e"/><path d="M-4 -32 q2 -14 12 -14 l2 8 q-6 0 -6 8Z" fill="#3f9a6a"/>`) },
    { id: 'bGhost', word: 'ghost blow-up', art: blow(`<path d="M-36 44 Q-42 -44 0 -48 Q42 -44 36 44 Q24 32 12 44 Q0 32 -12 44 Q-24 32 -36 44Z" fill="#fff" stroke="#d9d1e6" stroke-width="4" stroke-linejoin="round"/><ellipse cx="-12" cy="-12" rx="6" ry="8" fill="#3a2a44"/><ellipse cx="12" cy="-12" rx="6" ry="8" fill="#3a2a44"/><path d="M-8 8 Q0 16 8 8" stroke="#3a2a44" stroke-width="3" fill="none" stroke-linecap="round"/>`) },
    { id: 'bCat', word: 'cat blow-up', art: blow(`<path d="M-30 -26 L-34 -52 L-12 -38Z M30 -26 L34 -52 L12 -38Z" fill="#3a2a44"/><ellipse cx="0" cy="10" rx="36" ry="36" fill="#3a2a44"/><circle cx="-12" cy="0" r="8" fill="#ffe27f"/><circle cx="12" cy="0" r="8" fill="#ffe27f"/><ellipse cx="-12" cy="0" rx="2.5" ry="7" fill="#3a2a44"/><ellipse cx="12" cy="0" rx="2.5" ry="7" fill="#3a2a44"/><path d="M-6 16 Q0 22 6 16" stroke="#ff9ec7" stroke-width="3" fill="none" stroke-linecap="round"/>`) },
    { id: 'bSnow', word: 'snowman blow-up', art: blow(`<circle cy="18" r="28" fill="#fff" stroke="#d9e6f5" stroke-width="4"/><circle cy="-22" r="20" fill="#fff" stroke="#d9e6f5" stroke-width="4"/><circle cx="-7" cy="-26" r="3" fill="#3a2a44"/><circle cx="7" cy="-26" r="3" fill="#3a2a44"/><path d="M0 -20 l14 4 l-14 3Z" fill="#ff9a3c"/><path d="M-18 -6 Q0 2 18 -6" stroke="#ff5a6e" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-16" y="-52" width="32" height="14" rx="3" fill="#3a2a44"/><rect x="-22" y="-42" width="44" height="6" rx="3" fill="#3a2a44"/>`) },
    { id: 'bSanta', word: 'Santa blow-up', art: blow(`<g transform="translate(0 46) scale(.36)">${SANTA}</g>`) },
    { id: 'bDeer', word: 'reindeer blow-up', art: blow(`<g transform="translate(-4 44) scale(.8)">${A.zoo('reindeer', '#b8855a')}</g>`) },
    { id: 'bCane', word: 'candy cane arch', art: blow(`<path d="M-36 44 V-10 A36 36 0 0 1 36 -10 V44" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-36 44 V-10 A36 36 0 0 1 36 -10 V44" stroke="#ff4d79" stroke-width="16" fill="none" stroke-dasharray="12 12"/>`) },
    { id: 'bTree', word: 'tree blow-up', art: blow(`<rect x="-6" y="30" width="12" height="16" fill="#a8744f"/><path d="M0 -50 L-22 -18 H-12 L-32 12 H-18 L-40 36 H40 L18 12 H32 L12 -18 H22Z" fill="#3f9a6a" stroke="#2f7a52" stroke-width="3" stroke-linejoin="round"/><path d="${A.star(9)}" transform="translate(0 -52)" fill="#ffd166"/>${[[-10, 0, '#ff4d79'], [8, 20, '#ffd166'], [-18, 26, '#9fd2ff'], [4, -18, '#c9a6ff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>`).join('')}`) },
  ];

  /* ---------- trick or treat ---------- */
  K.scenes.treat = {
    enter(root) {
      const v = T.view(), tall = v.tall, S = K.save.data, H = hw(), n = S.looks.length, cs = tall ? 1.5 : 0.9, FY = tall ? v.Y(0.62) : 560;
      T.bg(root, night(v, FY), '#2a2350');
      const ND = 5, each = K.irand(2, 3), total = n * each, give = Array.from({ length: ND }, () => Math.floor(total / ND)); for (let i = 0; i < total % ND; i++) give[i]++;
      const doorAt = (i) => (tall ? [i < 3 ? 200 + i * 400 : 400 + (i - 3) * 400, i < 3 ? FY - 520 : FY - 20] : [130 + i * 235, FY - 8]);
      const HC = ['#ff9ec7', '#9fd2ff', '#c9a6ff', '#ffb38a', '#a6eec0'], greeters = K.shuffle([A.queen(), A.king(), `<g transform="translate(0 0) scale(2.4)">${A.pet('cat', '#ffb36b')}</g>`, `<g transform="scale(2.4)">${A.pet('dog', '#e2b07a')}</g>`, `<g transform="scale(2.2)">${A.owl()}</g>`]);
      const houses = Array.from({ length: ND }, (_, i) => {
        const [x, y] = doorAt(i), c = HC[i], g = K.g(`<path d="M-100 0 V-150 H100 V0Z" fill="#fff3c9" stroke="#e6b84a" stroke-width="4"/><path d="M-120 -146 L0 -236 L120 -146Z" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="4" stroke-linejoin="round"/>
          <rect x="-90" y="-120" width="44" height="44" fill="#ffe27f" stroke="#fff" stroke-width="5"/><rect x="-34" y="-104" width="68" height="104" fill="#3a2a44"/><g class="who" display="none" transform="translate(0 -4) scale(.36)">${greeters[i]}</g>
          <g class="door"><rect x="-34" y="-104" width="68" height="104" rx="4" fill="${sh(c, -0.2)}" stroke="${sh(c, -0.4)}" stroke-width="4"/><circle cx="20" cy="-50" r="5" fill="#ffd166"/></g>
          <g transform="translate(74 -44) scale(.9)">${T.BLOW[i % 3].art}</g><rect x="-120" y="-240" width="240" height="250" fill="#fff" opacity="0"/>`, root, { transform: `translate(${x} ${y}) scale(${cs})`, class: 'btn' });
        return { g, x, y, done: false };
      });
      T.back(root, v);
      const cap = T.caption(root, v);
      const C = T.cast(root, v, { band: tall ? [FY + 120, FY + 300] : [640, 720], xs: [110, 1090], s: tall ? 1 : 0.5, maxPets: 2 });
      C.girls.forEach((a) => dress(a, H.cos[a.i]));
      const bx = tall ? 600 : 1100, by = tall ? v.bot - 190 : 740;
      const bucket = K.g(`<g transform="scale(${cs * 1.3})"><path d="M-40 -30 H40 L30 34 H-30Z" fill="#ff9a3c" stroke="#e07a1e" stroke-width="4" stroke-linejoin="round"/><path d="M-36 -30 Q0 -84 36 -30" stroke="#3a2a44" stroke-width="5" fill="none"/><path d="M-18 -6 l6 -10 l6 10Z M6 -6 l6 -10 l6 10Z" fill="#6b3a1e"/><path d="M-16 8 Q0 22 16 8" stroke="#6b3a1e" stroke-width="4" fill="none"/></g>`, root, { transform: `translate(${bx} ${by})` });
      const num = K.g('', root, { transform: `translate(${bx + (tall ? 150 : 0)} ${by - (tall ? 0 : 92)})`, 'pointer-events': 'none' });
      let got = 0, busy = false, left = ND;
      const show = () => { num.innerHTML = A.label(String(got), tall ? 64 : 36); };
      show();
      const candy = (k) => `<g transform="scale(1.3)"><path d="M-22 0 l-12 -9 v18Z M22 0 l12 -9 v18Z" fill="${COLS[k % 7]}"/><ellipse rx="20" ry="13" fill="${COLS[k % 7]}" stroke="${sh(COLS[k % 7], -0.25)}" stroke-width="3"/><path d="M-6 -11 q10 11 0 22" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/></g>`;
      houses.forEach((h, i) => K.tap(h.g, async () => {
        if (busy || h.done) { if (h.done) K.replay(h.g, 'pop', 400); return; }
        busy = true; h.done = true; K.audio.sfx('tap');
        C.girls.forEach((a, k) => { a.busy = true; C.go(a, h.x + (k - (n - 1) / 2) * 70 * a.s * 1.4, C.band[0] + (k % 2) * 30, 520).then(() => { a.busy = false; a.faceTo(h.x); }); });
        await K.wait(900); K.voice.say('Knock knock! Trick or treat!'); await K.wait(1300);
        K.tween(400, (t) => h.g.querySelector('.door').setAttribute('transform', `translate(${-34 * t * 1.7} 0) scale(${1 - t * 0.85} 1)`)); h.g.querySelector('.who').setAttribute('display', ''); K.audio.sfx('giggle'); cap('Happy Halloween!');
        for (let k = 0; k < give[i]; k++) { await K.wait(420); await T.toss(candy(got), h.x, h.y - 70 * cs, bx, by - 30 * cs, cs, 480); got++; show(); K.audio.sfx('count', got); K.replay(bucket, 'pop', 300); }
        K.voice.say(`${got} ${got === 1 ? 'candy' : 'candies'}.`); busy = false;
        if (--left > 0) return;
        await K.wait(1600); cap(`You have ${total} candies and ${n} princesses. Time to share! ${total} shared by ${n} is ${each} each.`, { keep: true });
        for (let r = 0; r < each; r++) for (const a of C.girls) { await T.toss(candy(got--), bx, by - 30 * cs, a.x, a.y - 150 * a.s, cs, 260); a.happy(); show(); }
        K.audio.sfx('fanfare'); K.fx.confetti(50, 600, v.top); C.cheer(); T.daily('treat', 3, 600, v.M); H.candy = (H.candy || 0) + total; K.save.write();
        T.bar(root, v, [[I.again, 'again', () => K.go('treat'), 'url(#gBtnMint)']], tall ? { x: 1040 } : { x: 60, y: 720 });
      }));
      K.hintOnce('treat', 'Trick or treat! Tap a door to knock. Count the candy in your pumpkin bucket!');
    },
  };

  T.place('holiday', 'xtree', 'Christmas tree', 'Let us decorate the Christmas tree!', `<g transform="translate(0 40) scale(.19)">${treeArt(false, { items: [], lights: true }).replace(/class="twinkle"/g, '')}</g>`);
  T.place('holiday', 'xeve', 'Christmas Eve', 'It is Christmas Eve!', `<g transform="translate(0 6) scale(1.25)">${stocking('#ff5a6e', '', true)}</g>`);
  T.place('holiday', 'halloween', 'Halloween', 'Happy Halloween!', `<g transform="translate(0 -4) scale(1.05)">${T.BLOW[0].art.replace('class="bob"', '')}</g>`);
})();
