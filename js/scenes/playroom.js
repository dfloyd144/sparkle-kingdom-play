/* Playroom: pull toys out of the tray, put them anywhere, tap them to play. Her latest picture hangs on the wall.
   Craft table: draw with a finger (colors, rainbow, thick and thin), add stamps (lots of Christmas ones), undo, start over. */
(function () {
  const A = K.art, I = A.icons, T = K.town;
  const pic = (icon, s = 0.6) => `<g transform="scale(${s})">${icon}</g>`;

  /* ---------- the picture (saved as paper coordinates 1000 x 800) ---------- */
  const PW = 1000, PH = 800;
  const COLORS = ['#ff4d6d', '#ff9a3c', '#ffd23f', '#4cc27a', '#4aa8ff', '#9a6cf0', '#ff8fc0', '#8c5a3a', '#3b2b31', 'rainbow'];
  const STAMPS = () => [...['tree', 'star', 'present', 'snowman', 'candycane', 'stocking', 'snowflake', 'gingerbread', 'bell', 'wreath'].map((t) => ({ id: t, word: A.XMAS_WORDS[t], art: A.xmas(t, 0) })),
    { id: 'heart', word: 'heart', art: `<path d="${A.heart(2.4)}" transform="translate(0 10)" fill="#ff7fb2" stroke="#e0609a" stroke-width="3"/>` },
    { id: 'flower', word: 'flower', art: A.flowerHead('#ff9ec7', 22) }];
  const pathD = (p) => { let d = `M${p[0]} ${p[1]}`; for (let i = 2; i < p.length; i += 2) d += ` L${p[i]} ${p[i + 1]}`; return p.length === 2 ? d + ` l0.1 0` : d; };
  const strokeSvg = (s) => `<path d="${pathD(s.p)}" stroke="${s.c === 'rainbow' ? 'url(#gCraftRb)' : s.c}" stroke-width="${s.w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const picState = () => { const c = T.state('craft', { strokes: [], stamps: [] }); if (!Array.isArray(c.strokes)) c.strokes = []; if (!Array.isArray(c.stamps)) c.stamps = []; return c; };
  T.craftSvg = () => {
    const c = picState(), st = STAMPS();
    return `<defs><linearGradient id="gCraftRb" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${PW}" y2="${PH}">${['#ff4d6d', '#ff9a3c', '#ffd23f', '#4cc27a', '#4aa8ff', '#9a6cf0'].map((col, i) => `<stop offset="${i / 5}" stop-color="${col}"/>`).join('')}</linearGradient><clipPath id="cCraft"><rect width="${PW}" height="${PH}" rx="16"/></clipPath></defs>
      <rect width="${PW}" height="${PH}" rx="16" fill="#fff"/><g clip-path="url(#cCraft)" class="ink">${c.strokes.map(strokeSvg).join('')}${c.stamps.map((s) => { const it = st.find((q) => q.id === s.t); return it ? `<g transform="translate(${s.x} ${s.y}) scale(2.2)">${it.art}</g>` : ''; }).join('')}</g>`;
  };

  /* ===================== PLAYROOM ===================== */
  // toys whose color she picks: every tap on one moves it to the next color (saved with the toy)
  const tc = (rec) => (T.COL || [['pink', '#ff7fb2']])[((rec && rec.c) || 0) % (T.COL ? T.COL.length : 1)];
  const rocker = (kind, c) => { const d = K.shade(c, -0.25); return `<path d="M-50 30 Q0 54 50 30" stroke="#c99a72" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-24 36 V14 M22 36 V14" stroke="#c99a72" stroke-width="7" stroke-linecap="round"/>
    <path d="M-34 0 Q-56 4 -50 26" stroke="${kind === 'lion' ? '#e6a52e' : '#fff'}" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="2" rx="34" ry="18" fill="${c}" stroke="${d}" stroke-width="3"/>
    ${kind === 'lion' ? `<circle cx="34" cy="-22" r="25" fill="#e6a52e" stroke="#c98a1e" stroke-width="3"/><circle cx="36" cy="-20" r="16" fill="${c}" stroke="${d}" stroke-width="3"/><circle cx="31" cy="-23" r="2.6" fill="#3a2a44"/><circle cx="42" cy="-23" r="2.6" fill="#3a2a44"/><path d="M33 -15 q4 4 8 0" stroke="#3a2a44" stroke-width="2" fill="none" stroke-linecap="round"/>`
      : `<path d="M18 -8 L30 -40 Q48 -48 52 -30 L46 -18 Q36 -8 30 4Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M20 -10 L30 -40" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="42" cy="-32" r="2.6" fill="#3a2a44"/>`}
    <rect x="-14" y="-20" width="26" height="12" rx="5" fill="#fff" stroke="${d}" stroke-width="2"/>`; };
  const babyDoll = (c) => `<path d="M-26 -4 Q-30 44 0 46 Q30 44 26 -4Z" fill="${c}" stroke="${K.shade(c, -0.25)}" stroke-width="3"/><path d="M-22 10 Q0 24 22 10" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/><circle cy="-22" r="22" fill="#fde2d1" stroke="#e8b89a" stroke-width="3"/>
    <path d="M-6 -42 q6 -10 12 0" stroke="#b07a4a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-8" cy="-24" r="2.8" fill="#3a2a44"/><circle cx="8" cy="-24" r="2.8" fill="#3a2a44"/><circle cy="-14" r="5" fill="#ff9ec7" stroke="#e070a0" stroke-width="2"/>`;
  const plushDog = (c) => `<g transform="translate(0 38) scale(.95)">${A.pet('dog', c)}</g><path d="M0 20 l-12 -7 v14Z M0 20 l12 -7 v14Z" fill="#ff5a6e"/>`;
  const PUMPKIN = `<path d="M-4 -30 q2 -16 14 -16" stroke="#6fa85a" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="-20" cy="6" rx="22" ry="32" fill="#ff9a4a" stroke="#e07a2a" stroke-width="3"/><ellipse cx="20" cy="6" rx="22" ry="32" fill="#ff9a4a" stroke="#e07a2a" stroke-width="3"/><ellipse cx="0" cy="6" rx="22" ry="34" fill="#ffab5e" stroke="#e07a2a" stroke-width="3"/>
    <circle cx="-9" cy="0" r="3.4" fill="#3a2a44"/><circle cx="9" cy="0" r="3.4" fill="#3a2a44"/><path d="M-9 12 Q0 22 9 12" stroke="#3a2a44" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const PHONE = `<rect x="-26" y="-46" width="52" height="92" rx="12" fill="#3a3550" stroke="#ff7fb2" stroke-width="5"/><rect x="-19" y="-36" width="38" height="62" rx="5" fill="#9fd2ff"/><path d="${A.star(13)}" transform="translate(0 -6)" fill="#ffd166"/><circle cy="35" r="5" fill="#fff"/>`;
  const TOYS = () => [
    { id: 'blocks', word: 'blocks', sfx: 'pop', art: T.PIC.playroom }, { id: 'ball', word: 'ball', sfx: 'boing', art: pic(I.ball, 0.9) }, { id: 'teddy', word: 'teddy bear', sfx: 'giggle', art: pic(I.teddy, 0.9) },
    { id: 'train', word: 'train', sfx: 'honk', art: `<rect x="-44" y="-14" width="56" height="34" rx="6" fill="#ff7fb2" stroke="#e0609a" stroke-width="3"/><rect x="12" y="-34" width="32" height="54" rx="6" fill="#9fd2ff" stroke="#5aa7d8" stroke-width="3"/><rect x="18" y="-26" width="20" height="18" fill="#fff"/><rect x="-34" y="-34" width="14" height="22" fill="#ffd166"/><circle cx="-26" cy="26" r="11" fill="#5a4a6a"/><circle cx="4" cy="26" r="11" fill="#5a4a6a"/><circle cx="32" cy="26" r="11" fill="#5a4a6a"/>` },
    { id: 'robot', word: 'robot', sfx: 'tinkle', art: `<rect x="-26" y="-10" width="52" height="46" rx="8" fill="#c9d6e8" stroke="#8a9ab8" stroke-width="3"/><rect x="-20" y="-44" width="40" height="30" rx="8" fill="#dfe8f7" stroke="#8a9ab8" stroke-width="3"/><circle cx="-8" cy="-30" r="5" fill="#4aa8ff"/><circle cx="8" cy="-30" r="5" fill="#4aa8ff"/><path d="M0 -44 V-56" stroke="#8a9ab8" stroke-width="3"/><circle cy="-58" r="5" fill="#ff7fb2"/><rect x="-12" y="2" width="24" height="14" rx="3" fill="#ffd166"/><path d="M-26 0 H-40 M26 0 H40" stroke="#8a9ab8" stroke-width="7" stroke-linecap="round"/>` },
    { id: 'dino', word: 'dinosaur', sfx: 'boing', art: `<path d="M-46 20 Q-56 -6 -30 -8 Q-10 -40 16 -30 L22 -46 Q44 -50 46 -30 Q46 -18 30 -16 L26 4 Q40 20 20 24 V36 H8 V26 H-14 V36 H-26 V24 Q-40 26 -46 20Z" fill="#7fd8a8" stroke="#4fa87a" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="-36" r="3.5" fill="#3a2a44"/>${[-22, -8, 6].map((x) => `<path d="M${x} -${x === -8 ? 30 : 22} l6 -12 l6 12Z" fill="#ffd166"/>`).join('')}` },
    { id: 'rocket', word: 'rocket', sfx: 'whoosh', art: pic(I.rocket, 0.9) }, { id: 'unicorn', word: 'unicorn', sfx: 'sparkle', art: pic(I.unicorn, 0.9) },
    { id: 'drum', word: 'drum', sfx: 'pop', art: `<ellipse cy="18" rx="40" ry="12" fill="#e0609a"/><rect x="-40" y="-14" width="80" height="32" fill="#ff8fc0"/><path d="M-40 -14 L-20 18 L0 -14 L20 18 L40 -14" stroke="#fff" stroke-width="3" fill="none"/><ellipse cy="-14" rx="40" ry="12" fill="#fff8f2" stroke="#e0609a" stroke-width="3"/><path d="M-30 -44 L-6 -18 M30 -44 L6 -18" stroke="#b07a4a" stroke-width="5" stroke-linecap="round"/>` },
    { id: 'car', word: 'car', sfx: 'honk', art: `<g transform="scale(.95)">${T.PIC.trip}</g>` }, { id: 'boat', word: 'boat', sfx: 'splash', art: T.PIC.cruise },
    { id: 'duck', word: 'duck', sfx: 'giggle', art: A.duck }, { id: 'teapot', word: 'tea set', sfx: 'chime', art: pic(I.teapot, 0.9) }, { id: 'book', word: 'book', sfx: 'swoosh', art: pic(I.book, 0.9) },
    { id: 'wand', word: 'wand', sfx: 'sparkle', art: pic(I.wand, 0.9) }, { id: 'crown', word: 'crown', sfx: 'chime', art: pic(I.crown, 0.9) }, { id: 'bells', word: 'bells', sfx: 'jingle', art: pic(I.bells, 0.9) },
    { id: 'kite', word: 'kite', sfx: 'whoosh', art: `<path d="M0 -44 L30 -8 L0 34 L-30 -8Z" fill="#c9a6ff" stroke="#9a7fe0" stroke-width="3" stroke-linejoin="round"/><path d="M0 -44 V34 M-30 -8 H30" stroke="#fff" stroke-width="2"/><path d="M0 34 q10 8 0 16 q-10 8 0 16" stroke="#ff7fb2" stroke-width="3" fill="none"/>` },
    { id: 'top', word: 'spinning top', sfx: 'tinkle', art: `<path d="M-34 -10 H34 L0 40Z" fill="#ffd166" stroke="#e6a52e" stroke-width="3" stroke-linejoin="round"/><path d="M-26 0 H26" stroke="#ff7fb2" stroke-width="8"/><rect x="-5" y="-36" width="10" height="28" rx="4" fill="#9fd2ff" stroke="#5aa7d8" stroke-width="3"/>` },
    { id: 'doll', word: 'doll', sfx: 'giggle', art: `<g transform="translate(0 44) scale(.42)">${A.princess({ skin: '#fde2d1', hair: 4, style: 1, dress: 1, color: 3, crown: 3 })}</g>` },
    { id: 'rhorse', word: 'rocking horse', sfx: 'neigh', rock: 1, cyc: 1, art: rocker('horse', '#ff7fb2'), draw: (rec) => rocker('horse', tc(rec)[1]) },
    { id: 'rlion', word: 'rocking lion', sfx: 'boing', rock: 1, cyc: 1, art: rocker('lion', '#ffd23f'), draw: (rec) => rocker('lion', tc({ c: ((rec && rec.c) || 0) + 3 })[1]) },
    { id: 'baby', word: 'baby doll', sfx: 'giggle', cyc: 1, art: babyDoll('#ff7fb2'), draw: (rec) => babyDoll(tc(rec)[1]) },
    { id: 'pdog', word: 'stuffed puppy', sfx: 'giggle', cyc: 1, art: plushDog('#e2b07a'), draw: (rec) => plushDog(rec && rec.c ? tc(rec)[1] : '#e2b07a') },
    { id: 'pumpkin', word: 'pumpkin', sfx: 'boing', art: PUMPKIN }, { id: 'phone', word: 'phone', sfx: 'tinkle', art: PHONE },
  ];

  K.scenes.playroom = {
    enter(root) {
      const v = T.view(), cs = v.tall ? 1.6 : 0.9, PR = T.state('playroom', { items: [{ t: 'blocks', x: 300, y: 640 }, { t: 'teddy', x: 820, y: 660 }] });
      if (!Array.isArray(PR.items)) PR.items = [];
      const FY = v.tall ? v.Y(0.44) : 420;
      T.bg(root, `<rect x="-900" y="${FY}" width="3000" height="2600" fill="#f0d2b4"/><rect x="-900" y="${FY}" width="3000" height="${16 * cs}" fill="#fff"/>
        ${Array.from({ length: 9 }, (_, i) => `<path d="${A.star(10 * cs)}" transform="translate(${90 + i * 135} ${v.top + (FY - v.top) * (0.25 + (i % 3) * 0.2)})" fill="#fff" opacity=".7"/>`).join('')}
        <ellipse cx="600" cy="${FY + (v.bot - FY) * 0.42}" rx="${v.tall ? 520 : 430}" ry="${v.tall ? 300 : 130}" fill="#ffd1e8"/><ellipse cx="600" cy="${FY + (v.bot - FY) * 0.42}" rx="${v.tall ? 430 : 350}" ry="${v.tall ? 240 : 100}" fill="#ffe6f2"/>`, '#e9dcff');
      // her picture on the wall
      const fw = v.tall ? 460 : 250, fx = v.tall ? 110 : 150, fy = FY - (v.tall ? 520 : 290);
      const frame = K.g(`<rect x="${fx - 14}" y="${fy - 14}" width="${fw + 28}" height="${fw * 0.8 + 28}" rx="14" fill="#ffd166" stroke="#e6a52e" stroke-width="5"/><g transform="translate(${fx} ${fy}) scale(${fw / PW})">${T.craftSvg()}</g>`, root);
      K.tap(frame, () => { T.word(v, 'my picture', fx + fw / 2, fy - 60); K.audio.sfx('sparkle'); });
      // craft table
      const tx = v.tall ? 900 : 950, ty = FY + (v.tall ? 150 : 60);
      const table = K.g(`<path d="M-120 -90 H120 V-70 H-120Z" fill="#c99a72" stroke="#a87e5a" stroke-width="4"/><path d="M-104 -70 V0 M104 -70 V0" stroke="#a87e5a" stroke-width="14" stroke-linecap="round"/>
        <rect x="-60" y="-104" width="80" height="14" fill="#fff" stroke="#d9c8e8" stroke-width="2"/>${['#ff4d6d', '#ffd23f', '#4aa8ff', '#4cc27a'].map((c, i) => `<rect x="${40 + i * 14}" y="-126" width="9" height="36" rx="3" fill="${c}"/>`).join('')}
        <g transform="translate(0 -150)">${A.label('craft table', 26)}</g><rect x="-130" y="-170" width="260" height="180" fill="#fff" opacity="0"/>`, root, { transform: `translate(${tx} ${ty}) scale(${cs})`, class: 'btn' });
      K.tap(table, () => { K.audio.sfx('tap'); K.voice.say('To the craft table!'); K.wait(600).then(() => K.go('craft')); });
      const toyG = K.g('', root);
      T.back(root, v);
      const band = v.tall ? [v.Y(0.62), v.Y(0.78)] : [560, 690];
      const C = T.cast(root, v, { band, s: v.tall ? 1 : 0.56 });
      const toys = TOYS();
      T.tray(root, toyG, v, toys, PR.items, {
        s: cs * 1.35, max: 30,
        in: (p) => ({ x: p.x, y: ((p.y - v.top) / v.H) * 1000 }), out: (r) => ({ x: r.x, y: v.top + (r.y / 1000) * v.H }),
        spawn: () => ({ x: K.rand(160, 1040), y: K.rand(band[0] - 60 * cs, band[1]) }),
        placed: (rec, it, el, q) => { const a = C.near(q.x, q.y, 'girl'); if (a) { a.faceTo(q.x); a.happy(); a.play('a-hop', 450); } },
        tap: (rec, it, el, q) => {
          K.audio.sfx(it.sfx || 'pop');
          const s = cs * 1.35 * (it.s || 1);
          if (it.cyc) { rec.c = ((rec.c || 0) + 1) % T.COL.length; el.firstChild.innerHTML = it.draw(rec); K.save.write(); }
          if (it.id === 'phone') { K.wait(900).then(() => K.go('arcade', { phone: true })); return; }
          if (it.rock) K.tween(1700, (t) => K.place(el, q.x, q.y, s, Math.sin(t * Math.PI * 6) * 13), 'linear').then(() => K.place(el, q.x, q.y, s));
          else if (it.id === 'rocket' || it.id === 'kite') K.tween(1300, (t) => K.place(el, q.x, q.y - Math.sin(t * Math.PI) * 420 * cs, s), 'linear');
          else if (it.id === 'train' || it.id === 'car' || it.id === 'boat') K.tween(1300, (t) => K.place(el, q.x + Math.sin(t * Math.PI) * 260 * cs * (q.x > 600 ? -1 : 1), q.y, s), 'linear');
          else if (it.id === 'top') K.tween(1400, (t) => K.place(el, q.x, q.y, s, Math.sin(t * 30) * 14), 'linear').then(() => K.place(el, q.x, q.y, s));
          else K.tween(700, (t) => K.place(el, q.x, q.y - Math.abs(Math.sin(t * Math.PI * 2)) * 70 * cs, s), 'linear');
          const a = C.near(q.x, q.y, 'girl');
          if (a) { a.busy = true; C.go(a, q.x + (a.x < q.x ? -90 : 90) * a.s, K.clamp(q.y + 30, band[0], band[1]), 420).then(() => { a.busy = false; a.faceTo(q.x); a.happy(); a.play('a-jump', 700); }); }
        },
      });
      K.hintOnce('playroom', 'This is the playroom! Pull toys out of the tray and put them anywhere. Tap a toy to play with it. Tap the craft table to draw.');
    },
  };

  /* ===================== CRAFT TABLE ===================== */
  const IDEAS = ['Draw a Christmas tree with a star on top.', 'Draw a snowman with a carrot nose and three buttons.', 'Draw three presents, each with a bow.', 'Draw a snowy night with lots of snowflakes.', 'Draw a gingerbread house with a candy cane door.', 'Draw a reindeer with big antlers.', 'Draw your family by the Christmas tree.', 'Draw stockings hanging in a row. How many will you draw?'];
  K.scenes.craft = {
    enter(root) {
      const v = T.view(), CR = picState();
      const pw = v.tall ? 1060 : 600, k = pw / PW, ph = PH * k, px = 600 - pw / 2, py = v.tall ? v.top + 230 : 150;
      T.bg(root, `<rect x="${px - 20}" y="${py - 20}" width="${pw + 40}" height="${ph + 40}" rx="26" fill="#c99a72" stroke="#a87e5a" stroke-width="6"/>`, '#ffe9f4');
      const paper = K.g(T.craftSvg(), root, { transform: `translate(${px} ${py}) scale(${k})` });
      const ink = paper.querySelector('.ink');
      const hit = K.el('rect', { width: PW, height: PH, fill: '#fff', opacity: 0 }, paper);
      const cap = T.caption(root, v);
      T.btn(root, v, v.tall ? 110 : 62, v.tall ? v.top + 70 : 150, I.arrowL, '', () => K.go('playroom'), { r: v.tall ? 62 : 38, fill: 'url(#gBtnLilac)' });
      let color = COLORS[0], width = 14, stamp = null, n = 0;
      const stamps = STAMPS();
      const loc = (p) => [Math.round(K.clamp((p.x - px) / k, 0, PW)), Math.round(K.clamp((p.y - py) / k, 0, PH))];
      const redraw = () => { ink.innerHTML = CR.strokes.map(strokeSvg).join('') + CR.stamps.map((s) => { const it = stamps.find((q) => q.id === s.t); return it ? `<g transform="translate(${s.x} ${s.y}) scale(2.2)">${it.art}</g>` : ''; }).join(''); };
      const order = []; // what was added, so undo works for strokes and stamps alike
      let cur = null, el = null;
      K.drag(hit, {
        start: (p) => {
          if (stamp) return;
          if (CR.strokes.length >= 90) { cap('This paper is full! Tap the new paper button to start another picture.'); return false; }
          cur = { c: color, w: width, p: loc(p) }; CR.strokes.push(cur); order.push('s');
          el = K.el('path', { stroke: color === 'rainbow' ? 'url(#gCraftRb)' : color, 'stroke-width': width, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: pathD(cur.p) }, ink);
        },
        move: (p) => {
          if (!cur || cur.p.length >= 320) return;
          const [x, y] = loc(p), m = cur.p.length;
          if (K.dist(x, y, cur.p[m - 2], cur.p[m - 1]) < 9) return;
          cur.p.push(x, y); el.setAttribute('d', pathD(cur.p));
        },
        end: () => { if (cur && ++n % 6 === 0) K.voice.say(K.pick(['Beautiful!', 'What a lovely picture!', 'I love the colors!', 'So creative!'])); cur = null; K.save.write(); },
        tap: (p) => {
          if (stamp) {
            if (CR.stamps.length >= 40) { cap('That is a lot of stamps! Tap undo to take one away.'); return; }
            const [x, y] = loc(p); CR.stamps.push({ t: stamp.id, x, y }); order.push('t'); redraw(); K.audio.sfx('pop'); T.word(v, stamp.word, p.x, p.y - 130 * k * 2);
          }
          cur = null; K.save.write();
        },
      });
      /* ---------- tools ---------- */
      const marks = [];
      const mark = (b, on) => b.querySelector('.ring').setAttribute('stroke', on ? '#ff5fa2' : '#fff');
      const choose = (b) => { marks.forEach((m) => mark(m, m === b)); };
      const dot = (c) => (c === 'rainbow' ? `<circle r="30" fill="url(#gCraftRb2)"/>` : `<circle r="30" fill="${c}"/>`);
      K.g(`<defs><linearGradient id="gCraftRb2" x1="0" y1="0" x2="1" y2="1">${['#ff4d6d', '#ff9a3c', '#ffd23f', '#4cc27a', '#4aa8ff', '#9a6cf0'].map((col, i) => `<stop offset="${i / 5}" stop-color="${col}"/>`).join('')}</linearGradient></defs>`, root);
      const colorAt = (i) => (v.tall ? [110 + i * 109, py + ph + 110] : [70 + (i % 2) * 100, 240 + Math.floor(i / 2) * 96]);
      const stampAt = (i) => (v.tall ? [130 + (i % 6) * 188, py + ph + 280 + Math.floor(i / 6) * 170] : [1010 + (i % 2) * 100, 190 + Math.floor(i / 2) * 84]);
      COLORS.forEach((c, i) => {
        const [x, y] = colorAt(i);
        const b = K.button(root, x, y, dot(c), () => { color = c; stamp = null; choose(b); if (c !== 'rainbow') K.audio.sfx('pop'); else K.voice.say('rainbow'); }, { r: v.tall ? 48 : 40 });
        marks.push(b); if (i === 0) mark(b, true);
      });
      stamps.forEach((s, i) => {
        const [x, y] = stampAt(i);
        const b = K.button(root, x, y, `<g transform="scale(.8)">${s.art}</g>`, () => { stamp = s; choose(b); K.voice.say(s.word); }, { r: v.tall ? 70 : 38 });
        marks.push(b);
      });
      const ty = v.tall ? v.bot - 170 : 735, tx = (i) => (v.tall ? 240 + i * 180 : 360 + i * 120), tr = v.tall ? 70 : 40;
      const sizeB = T.btn(root, v, tx(0), ty, `<circle class="szd" r="10" fill="#6d4a92"/>`, v.tall ? 'thin' : '', () => {
        width = width === 14 ? 34 : width === 34 ? 6 : 14;
        sizeB.querySelector('.szd').setAttribute('r', width === 34 ? 24 : width === 6 ? 5 : 10); K.audio.sfx('pop'); K.voice.say(width === 34 ? 'thick' : width === 6 ? 'very thin' : 'thin');
      }, { r: tr });
      T.btn(root, v, tx(1), ty, I.again, v.tall ? 'undo' : '', () => {
        const last = order.pop() || (CR.stamps.length && !CR.strokes.length ? 't' : 's');
        if (last === 't') CR.stamps.pop(); else CR.strokes.pop();
        redraw(); K.save.write(); K.audio.sfx('swoosh');
      }, { r: tr });
      T.btn(root, v, tx(2), ty, `<rect x="-22" y="-28" width="44" height="56" rx="5" fill="#fff" stroke="#9a7fe0" stroke-width="4"/><path d="M-10 -8 H10 M-10 4 H10" stroke="#d9c8e8" stroke-width="3"/><path d="${A.star(9)}" transform="translate(16 -24)" fill="#ffd166"/>`, v.tall ? 'new paper' : '', () => {
        CR.strokes.length = 0; CR.stamps.length = 0; order.length = 0; redraw(); K.save.write(); K.audio.sfx('swoosh'); K.voice.say('A new piece of paper!');
      }, { r: tr });
      T.btn(root, v, tx(3), ty, `<path d="M0 -30 A20 20 0 0 1 12 6 V14 H-12 V6 A20 20 0 0 1 0 -30Z" fill="#fff6b0" stroke="#e6b84a" stroke-width="4"/><rect x="-9" y="16" width="18" height="10" rx="3" fill="#b9a6d6"/>`, v.tall ? 'idea' : '', () => { cap(IDEAS[(CR.idea = ((CR.idea || 0) + 1) % IDEAS.length)]); }, { r: tr });
      T.btn(root, v, tx(4), ty, I.check, v.tall ? 'hang it up' : '', () => {
        K.audio.sfx('fanfare'); K.fx.confetti(50, 600, v.top); cap('What a beautiful picture! It is hanging in the playroom.');
        if (CR.strokes.length + CR.stamps.length > 3) T.daily('craft', 1, 600, py + ph / 2);
        K.wait(2600).then(() => K.go('playroom'));
      }, { r: tr, fill: 'url(#gBtnMint)' });
      K.hintOnce('craft', 'Draw with your finger! Pick a color, or pick a stamp and tap the paper. Tap the light bulb for a Christmas idea.');
    },
  };
})();
