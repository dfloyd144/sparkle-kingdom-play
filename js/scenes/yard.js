/* Bug corner: an orb spider's web in the corner of the fence. Find bugs hiding in the garden (real facts),
   and when the spider goes for a nap, knock the food out of its web for everyone to eat (take-away counting).
   New house: pull decorations out of the tray and put them anywhere on the house; tap the wall or roof to paint it.
   Backyard: swing, slide, trampoline, sandbox, pool and a ball. Everyone comes to all three, pets too. */
(function () {
  const A = K.art, I = A.icons, T = K.town;
  const pic = (icon, s = 0.5) => `<g transform="scale(${s})">${icon}</g>`;

  /* ===================== BUG CORNER ===================== */
  const BUGS = [
    ['ladybug', 'ladybug', ['A ladybug can eat fifty tiny plant pests in one day. Gardeners love them!', 'Ladybugs fold their wings under their spotted shell.']],
    ['bee', 'bee', ['Honeybees have five eyes. Two big ones and three tiny ones.', 'Bees do a waggle dance to tell other bees where the flowers are.']],
    ['butterfly', 'butterfly', ['Butterflies taste with their feet!', 'A caterpillar turning into a butterfly is called metamorphosis.']],
    ['ant', 'ant', ['An ant can carry things much heavier than its own body.', 'Ants leave a smell trail so their friends can follow them.']],
    ['caterpillar', 'caterpillar', ['A caterpillar grows so fast that it has to shed its skin.', 'A caterpillar has six real legs, and extra stubby legs to hold on.']],
    ['snail', 'snail', ['A snail is not an insect. It is a mollusk, like an octopus!', 'A snail has thousands of tiny teeth on its tongue.']],
    ['dragonfly', 'dragonfly', ['Dragonflies were flying before the dinosaurs.', 'A dragonfly can fly backwards, and hover like a helicopter.']],
    ['grasshopper', 'grasshopper', ['A grasshopper has its ears on its tummy.', 'A grasshopper can jump twenty times its own length.']],
    ['firefly', 'firefly', ['Fireflies are really beetles. They glow to talk to each other.']],
  ];
  const SPIDER_FACTS = ['I am an orb weaver. I build a new web almost every night!', 'Spiders have eight legs. Insects have only six. So I am not an insect!', 'My silk is stronger than steel that is just as thin.', 'I feel the web shake when something lands in it.'];
  const FOODS = () => [['apple', pic(I.apple)], ['strawberry', pic(A.topping('strawberry'), 2.2)], ['banana', pic(A.topping('banana'), 2.2)], ['grapes', pic(A.topping('grape'), 2.4)],
    ['carrot', pic(I.carrot)], ['cherries', pic(I.cherries)], ['cookie', pic(I.cookie)], ['blueberry', pic(A.topping('blueberry'), 2.6)]];

  K.scenes.web = {
    enter(root) {
      const v = T.view(), cs = v.tall ? 1.7 : 1, W = T.state('webg', { found: {} });
      W.found = W.found || {};
      const HZ = v.tall ? v.Y(0.4) : 400, WX = v.tall ? 800 : 930, R = v.tall ? 250 : 150, WY = HZ - R * 0.55;
      T.bg(root, `${A.hills(HZ - 10)}${A.groundRect(HZ)}
        <g transform="translate(${v.tall ? 1040 : 1120} ${HZ + 30})">${A.tree(0, cs * 1.5)}</g>
        <g transform="translate(0 ${HZ + 4}) scale(${cs})">${A.fence(-60, 1200 / cs + 60, 0)}</g>
        <circle cx="${WX}" cy="${WY}" r="${R * 1.12}" fill="#4f9a66" opacity=".9"/><circle cx="${WX - R * 0.8}" cy="${WY + R * 0.5}" r="${R * 0.55}" fill="#5fae6a"/><circle cx="${WX + R * 0.8}" cy="${WY + R * 0.4}" r="${R * 0.6}" fill="#5fae6a"/>
        <rect x="${WX + R * 1.05}" y="${HZ - 150 * cs}" width="${18 * cs}" height="${190 * cs}" rx="6" fill="#fff" stroke="#e8d8f0" stroke-width="3"/>`);
      const webG = K.g('', root), hideG = K.g('', root);
      const cap = T.caption(root, v);
      T.back(root, v);
      // the web
      const ang = (k) => (k * Math.PI) / 4 + 0.2;
      webG.innerHTML = `<g stroke="#fff" fill="none" stroke-linecap="round" opacity=".92">${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<path d="M${WX} ${WY} L${(WX + Math.cos(ang(k)) * R).toFixed(1)} ${(WY + Math.sin(ang(k)) * R).toFixed(1)}" stroke-width="${2.2 * cs}"/>`).join('')}
        ${[0.25, 0.45, 0.65, 0.85, 1].map((f) => `<path d="M${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `${(WX + Math.cos(ang(k)) * R * f).toFixed(1)} ${(WY + Math.sin(ang(k)) * R * f).toFixed(1)}`).join(' L')}" stroke-width="${2 * cs}"/>`).join('')}</g>`;
      K.tap(webG, () => { K.audio.sfx('tinkle'); T.word(v, 'web', WX, WY - R - 40); });

      /* ---------- everyone ---------- */
      const band = v.tall ? [v.Y(0.74), v.Y(0.88)] : [640, 720];
      const C = T.cast(root, v, { band, s: v.tall ? 1.1 : 0.6, dragTop: HZ + 120 * cs });

      /* ---------- hidden bugs ---------- */
      const count = () => BUGS.filter((b) => W.found[b[0]]).length;
      const bookG = K.g('', root);
      const drawBook = () => {
        bookG.innerHTML = '';
        T.btn(bookG, v, v.tall ? 600 : 600, v.tall ? v.bot - 170 : 752, `<g transform="scale(.85)">${I.magnifier}</g><text y="14" text-anchor="middle" font-size="34" fill="#6d4a92" stroke="#fff" stroke-width="6" paint-order="stroke">${count()}</text>`, v.tall ? 'bugs found' : '', () => {
          const left = BUGS.filter((b) => !W.found[b[0]]).length;
          cap(left ? `You found ${count()} kinds of bugs. ${left} more are hiding. Tap the bushes, flowers and rocks!` : 'You found all nine kinds of bugs in the garden!');
        }, { r: v.tall ? 78 : 36, fill: 'url(#gBtnGold)' });
      };
      drawBook();
      const HIDES = [
        (i) => A.bush('#a9e3ad', 1.3), (i) => `<ellipse cx="0" cy="-16" rx="52" ry="26" fill="#c9c2d6" stroke="#a79fbb" stroke-width="3"/><ellipse cx="-14" cy="-24" rx="18" ry="8" fill="#e3deee"/>`,
        (i) => `<path d="M0 0 V-60" stroke="#6cc07a" stroke-width="6"/><g transform="translate(0 -70)">${A.flowerHead(K.data.FLOWER_COLORS[i % 7], 22)}</g><path d="M0 -20 q-26 -6 -30 -26 q24 0 30 26Z" fill="#7ccf7c"/>`,
        (i) => `<rect x="-60" y="-36" width="120" height="36" rx="18" fill="#b58460" stroke="#8c6444" stroke-width="3"/><ellipse cx="-52" cy="-18" rx="10" ry="16" fill="#e3c8a8" stroke="#8c6444" stroke-width="3"/>`,
        (i) => A.bush('#8fd8a0', 1.1), (i) => `<path d="M0 0 V-50" stroke="#6cc07a" stroke-width="6"/><g transform="translate(0 -60)">${A.flowerHead(K.data.FLOWER_COLORS[(i + 3) % 7], 22)}</g>`,
      ];
      const hx = v.tall ? [130, 420, 250, 560, 900, 1080] : [90, 260, 420, 560, 700, 1130], hy = v.tall ? [0.52, 0.5, 0.63, 0.61, 0.52, 0.63] : [0, 0, 0, 0, 0, 0];
      HIDES.forEach((art, i) => {
        const x = hx[i], y = v.tall ? v.Y(hy[i]) : 520 + (i % 2) * 50;
        const g = K.g(`<g class="in">${art(i)}</g><circle cy="-30" r="70" fill="#fff" opacity="0"/>`, hideG, { transform: `translate(${x} ${y}) scale(${cs})` });
        let busy = false;
        K.tap(g, () => {
          if (busy) return; busy = true;
          K.replay(g.firstChild, 'shake', 700); K.audio.sfx('flutter');
          const fresh = BUGS.filter((b) => !W.found[b[0]]), b = K.pick(fresh.length ? fresh : BUGS), first = !W.found[b[0]];
          const bug = K.g(`<g class="in">${A.bug(b[0], b[0] === 'ladybug' ? [2, 3] : undefined)}</g>`, hideG, { 'pointer-events': 'none' });
          K.tween(500, (t) => K.place(bug, x, y - 30 * cs - t * 150 * cs, cs * (0.4 + t * 0.9)), 'back');
          T.word(v, b[1], x, y - 300 * cs);
          W.found[b[0]] = true; K.save.write(); if (first) { drawBook(); T.daily('bug-' + b[0], 1, x, y - 200 * cs); }
          const n = (g._n = (g._n || 0) + 1);
          K.wait(1300).then(() => cap(b[2][n % b[2].length]));
          const a = C.near(x, band[0]); if (a) { a.faceTo(x); a.happy(); }
          K.wait(3600).then(() => K.tween(900, (t) => K.place(bug, x + t * 300 * (x > 600 ? -1 : 1), y - 180 * cs - t * 260 * cs, cs * (1.3 - t * 0.9)), 'in')).then(() => { bug.remove(); busy = false; });
          if (first && count() === BUGS.length) K.wait(5000).then(() => { K.audio.sfx('fanfare'); K.fx.confetti(60, 600, v.top); K.fx.stars(2, 600, v.M); });
        });
      });

      /* ---------- the spider and the food in the web ---------- */
      const thread = K.el('path', { stroke: '#fff', 'stroke-width': 2.5 * cs, opacity: 0.9 }, webG);
      const sp = K.g(`<g class="in">${A.bug('spider')}</g><circle cy="-20" r="60" fill="#fff" opacity="0"/>`, root);
      let spY = WY, phase = 'home', foods = [], nf = 0;
      const placeSp = () => { K.place(sp, WX, spY + 24 * cs, cs * 1.15); thread.setAttribute('d', `M${WX} ${v.top - 200} V${spY}`); thread.setAttribute('opacity', phase === 'home' ? 0 : 0.9); };
      const stock = () => {
        foods.forEach((f) => f.g.remove());
        const list = K.shuffle(FOODS()).slice(0, 6);
        foods = list.map(([word, art], k) => {
          const a = ang(k * 1.37 + 0.6), f = 0.5 + (k % 3) * 0.17, x = WX + Math.cos(a) * R * f, y = WY + Math.sin(a) * R * f;
          const g = K.g(`<g class="in">${art}</g><circle r="34" fill="#fff" opacity="0"/>`, webG, { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${cs * 1.25})` });
          const food = { g, word, x, y, hits: 0 };
          K.tap(g, () => knock(food));
          return food;
        });
        nf = foods.length;
      };
      const knock = async (f) => {
        if (f.gone) return;
        if (phase !== 'away') { K.replay(sp.firstChild, 'shake', 600); cap('The spider is still home. Tap the spider first!'); return; }
        f.hits++; K.audio.sfx('boing'); K.replay(g_in(f), 'shake', 500);
        if (f.hits < 2) { T.word(v, 'wiggle!', f.x, f.y - 70 * cs, { say: false }); return; }
        f.gone = true;
        const gy = band[0] + (band[1] - band[0]) * 0.3, gx = K.clamp(f.x + K.rand(-80, 80), 150, 1050);
        await K.tween(650, (t) => K.place(f.g, K.lerp(f.x, gx, t), K.lerp(f.y, gy - 30 * cs, t), cs * 1.25, t * 300), 'in');
        K.audio.sfx('pop'); nf--;
        cap(`${nf + 1} take away 1 is ${nf}. ${nf ? `${nf} left in the web!` : 'The web is empty!'}`);
        const a = C.near(gx, gy);
        if (a) { a.busy = true; await C.go(a, gx + (a.x < gx ? -50 : 50) * a.s, gy, 460); a.faceTo(gx); K.audio.sfx('munch'); a.happy(); a.play('a-hop', 450); a.busy = false; }
        T.word(v, f.word, gx, gy - 240 * cs);
        await K.tween(350, (t) => K.place(f.g, gx, gy - 30 * cs, cs * 1.25 * (1 - t)));
        f.g.remove();
        if (nf === 0) comeBack();
      };
      const g_in = (f) => f.g.firstChild;
      const leave = async () => {
        if (phase !== 'home') return;
        phase = 'going'; K.audio.sfx('swoosh');
        cap(SPIDER_FACTS[(W.n = (W.n || 0) + 1) % SPIDER_FACTS.length] + ' Now I am off for a nap.');
        await K.wait(2600);
        await K.tween(1600, (t) => { spY = K.lerp(WY, v.top - 260, t); placeSp(); }, 'in');
        phase = 'away';
        cap('The spider is gone! Tap the food to knock it out of the web.');
      };
      const comeBack = async () => {
        phase = 'going';
        await K.wait(1800);
        await K.tween(1600, (t) => { spY = K.lerp(v.top - 260, WY, t); placeSp(); }, 'out');
        phase = 'home'; placeSp();
        cap('Thank you! Spiders do not eat fruit. I eat flies and mosquitoes.');
        T.daily('web', 2, WX, WY); C.cheer(); K.audio.sfx('fanfare');
        await K.wait(3500);
        stock(); cap('Look! More food blew into my web.');
      };
      K.tap(sp, () => { if (phase === 'home') leave(); else K.audio.sfx('pop'); });
      stock(); placeSp();
      K.hintOnce('web', 'Tap the bushes, flowers and rocks to find bugs. Tap the spider, and when it goes for a nap, knock the food out of its web!');
    },
  };

  /* ===================== NEW HOUSE ===================== */
  const WALLS = [['yellow', '#fff3c9'], ['pink', '#ffd9ea'], ['blue', '#d9f0ff'], ['green', '#dff7ea'], ['purple', '#e9dcff'], ['white', '#ffffff']];
  const ROOFS = [['red', '#ff7d9c'], ['purple', '#b79cff'], ['blue', '#7fb8f0'], ['green', '#7fd8a8'], ['orange', '#ffb38a'], ['brown', '#b58460']];
  const HOUSE_ITEMS = () => [
    { id: 'door', word: 'door', art: `<path d="M-30 50 V-20 A30 30 0 0 1 30 -20 V50Z" fill="#ff8fc0" stroke="#e0609a" stroke-width="5"/><circle cx="16" cy="14" r="5" fill="#ffd166"/><path d="${A.heart(0.9)}" transform="translate(0 -14)" fill="#fff"/>` },
    { id: 'door2', word: 'blue door', art: `<rect x="-30" y="-50" width="60" height="100" rx="6" fill="#7fb8f0" stroke="#4a7fb8" stroke-width="5"/><rect x="-18" y="-38" width="36" height="30" rx="4" fill="#dff0ff"/><circle cx="16" cy="14" r="5" fill="#ffd166"/>` },
    { id: 'win', word: 'window', art: `<rect x="-36" y="-36" width="72" height="72" rx="8" fill="#bfe8ff" stroke="#fff" stroke-width="8"/><path d="M0 -36 V36 M-36 0 H36" stroke="#fff" stroke-width="6"/><path d="M-36 -36 q22 20 0 50 M36 -36 q-22 20 0 50" fill="#ffc2e2" opacity=".9"/>` },
    { id: 'win2', word: 'round window', art: `<circle r="36" fill="#bfe8ff" stroke="#fff" stroke-width="8"/><path d="M0 -36 V36 M-36 0 H36" stroke="#fff" stroke-width="6"/>` },
    { id: 'box', word: 'flower box', art: `<rect x="-44" y="0" width="88" height="26" rx="6" fill="#c99a72" stroke="#a87e5a" stroke-width="3"/>${[-28, 0, 28].map((x, i) => `<g transform="translate(${x} -10)">${A.flowerHead(K.data.FLOWER_COLORS[i * 2], 11)}</g>`).join('')}` },
    { id: 'chimney', word: 'chimney', art: `<rect x="-22" y="-40" width="44" height="80" fill="#e0907a" stroke="#b86a56" stroke-width="4"/><rect x="-28" y="-48" width="56" height="16" rx="4" fill="#c97a66"/><g class="bob"><circle cx="6" cy="-66" r="12" fill="#fff" opacity=".8"/><circle cx="18" cy="-88" r="16" fill="#fff" opacity=".6"/></g>` },
    { id: 'wreath', word: 'wreath', art: A.xmas('wreath') }, { id: 'lights', word: 'lights', art: A.xmas('lights') },
    { id: 'flags', word: 'flags', art: `<path d="M-50 -20 Q0 0 50 -20" stroke="#9a7fe0" stroke-width="3" fill="none"/>${[-36, -12, 12, 36].map((x, i) => `<path d="M${x - 10} ${-14 + Math.abs(x) * -0.12 + 6} h20 l-10 24Z" fill="${['#ff9ec7', '#ffd166', '#9fd2ff', '#a6eec0'][i]}"/>`).join('')}` },
    { id: 'balloons', word: 'balloons', art: `${[[-18, -20, '#ff9ec7'], [16, -28, '#9fd2ff'], [0, -4, '#ffd166']].map(([x, y, c]) => `<path d="M${x} ${y + 20} Q${x / 2} 30 0 50" stroke="#b9a6d6" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="18" ry="22" fill="${c}" stroke="${K.shade(c, -0.2)}" stroke-width="2"/>`).join('')}` },
    { id: 'mail', word: 'mailbox', art: `<rect x="-5" y="-6" width="10" height="56" fill="url(#gWood)"/><path d="M-30 -6 V-30 A16 16 0 0 1 -14 -46 H30 V-6Z" fill="#9fd2ff" stroke="#5aa7d8" stroke-width="4"/><rect x="20" y="-56" width="6" height="26" fill="#ff7fb2"/><path d="M26 -56 h14 v10 h-14Z" fill="#ff7fb2"/>` },
    { id: 'bush', word: 'bush', art: `<g transform="translate(0 26)">${A.bush()}</g>` }, { id: 'tree', word: 'tree', s: 1.3, art: `<g transform="translate(0 60) scale(.6)">${A.tree(1, 1)}</g>` },
    { id: 'flower', word: 'flower', art: `<path d="M0 40 V-6" stroke="#6cc07a" stroke-width="6"/><g transform="translate(0 -16)">${A.flowerHead('#ff9ec7', 20)}</g>` },
    { id: 'heart', word: 'heart', art: `<path d="${A.heart(2.6)}" transform="translate(0 12)" fill="#ff7fb2" stroke="#fff" stroke-width="4"/>` },
    { id: 'star', word: 'star', art: `<path d="${A.star(40)}" fill="url(#gGold)" stroke="#f0a930" stroke-width="3"/>` },
    { id: 'bird', word: 'bird house', art: `<rect x="-4" y="20" width="8" height="34" fill="url(#gWood)"/><path d="M-26 22 V-12 L0 -36 L26 -12 V22Z" fill="#ffe27f" stroke="#e6b84a" stroke-width="4" stroke-linejoin="round"/><circle cy="0" r="9" fill="#6d4a92"/>` },
    { id: 'lamp', word: 'lantern', art: `<path d="M-14 -30 H14 L20 22 H-20Z" fill="#fff6b0" stroke="#e6b84a" stroke-width="4" stroke-linejoin="round"/><rect x="-18" y="-40" width="36" height="12" rx="4" fill="#9a7fe0"/><circle cy="-2" r="26" fill="url(#gGlow)"/>` },
    { id: 'mat', word: 'welcome mat', art: `<rect x="-50" y="-16" width="100" height="32" rx="6" fill="#a6eec0" stroke="#5fae80" stroke-width="4"/><text y="8" text-anchor="middle" font-size="22" fill="#3f7a5a">hello</text>` },
    { id: 'cat', word: 'cat', art: `<g transform="translate(0 34) scale(.55)">${A.pet('cat', A.PET_TYPES.cat.colors[0])}</g>` },    ...(T.BLOW || []),
  ];
  const houseArt = (H) => `<rect x="-260" y="-300" width="520" height="300" fill="${WALLS[H.wall % WALLS.length][1]}" stroke="#e0c8a0" stroke-width="6" class="hWall"/>
    <path d="M-310 -296 L0 -480 L310 -296Z" fill="${ROOFS[H.roof % ROOFS.length][1]}" stroke="${K.shade(ROOFS[H.roof % ROOFS.length][1], -0.25)}" stroke-width="6" stroke-linejoin="round" class="hRoof"/>
    <rect x="-270" y="-8" width="540" height="16" rx="6" fill="#d9c8b0"/>`;
  /** The decorated house as a picture (for the backyard). */
  T.houseSvg = () => {
    const H = T.state('house', { wall: 0, roof: 0, items: [] }), items = HOUSE_ITEMS();
    return houseArt(H) + (H.items || []).map((r) => { const it = items.find((i) => i.id === r.t); return it ? `<g transform="translate(${r.x} ${r.y}) scale(${1.1 * (it.s || 1)})">${it.art}</g>` : ''; }).join('');
  };

  K.scenes.house = {
    enter(root) {
      const v = T.view(), H = T.state('house', { wall: 0, roof: 0, items: [] });
      if (!Array.isArray(H.items)) H.items = [];
      const hs = v.tall ? 1.6 : 0.78, HX = 600, HY = v.tall ? v.Y(0.52) : 520, GY = HY - 20;
      T.bg(root, `${A.hills(GY - 10)}${A.groundRect(GY)}<path d="M${HX - 60 * hs} ${HY} L${HX - 130 * hs} ${v.bot + 100} H${HX + 130 * hs} L${HX + 60 * hs} ${HY}Z" fill="url(#gPath)"/>`);
      const sun = K.g(A.sun(), root, { transform: `translate(1010 ${v.top + (v.tall ? 300 : 110)}) scale(${v.tall ? 1.2 : 0.7})` });
      K.tap(sun, () => { T.word(v, 'sun', 1000, v.top + (v.tall ? 480 : 220)); K.audio.sfx('chime'); });
      const houseG = K.g(houseArt(H), root, { transform: `translate(${HX} ${HY}) scale(${hs})` });
      const paint = () => { houseG.innerHTML = houseArt(H); wire(); K.save.write(); };
      const wire = () => {
        K.tap(houseG.querySelector('.hWall'), () => { H.wall = (H.wall + 1) % WALLS.length; paint(); K.audio.sfx('swoosh'); T.word(v, WALLS[H.wall][0] + ' wall', HX, HY - 340 * hs); });
        K.tap(houseG.querySelector('.hRoof'), () => { H.roof = (H.roof + 1) % ROOFS.length; paint(); K.audio.sfx('swoosh'); T.word(v, ROOFS[H.roof][0] + ' roof', HX, HY - 520 * hs); });
      };
      wire();
      const stG = K.g('', root);
      const cap = T.caption(root, v);
      T.back(root, v);
      const band = v.tall ? [v.Y(0.67), v.Y(0.74)] : [585, 640];
      const C = T.cast(root, v, { band, s: v.tall ? 0.95 : 0.52, maxPets: 3 });
      const PRAISE = ['So pretty!', 'I love it!', 'Beautiful!', 'Wow!', 'Good idea!', 'Perfect!'];
      let n = 0;
      T.tray(root, stG, v, HOUSE_ITEMS(), H.items, {
        s: hs * 1.1, max: 45, y: v.tall ? v.bot - 400 : 745,
        in: (p) => ({ x: (p.x - HX) / hs, y: (p.y - HY) / hs }), out: (r) => ({ x: HX + r.x * hs, y: HY + r.y * hs }),
        spawn: () => ({ x: HX + K.rand(-200, 200) * hs, y: HY - K.rand(40, 260) * hs }),
        placed: (rec, it, el, q) => {
          K.fx.sparkle(q.x, q.y, { n: 8, spread: 60 });
          const a = C.near(q.x, band[0], 'girl'); if (a && ++n % 2) { a.faceTo(q.x); a.happy(); a.play('a-hop', 450); C.say(a, K.pick(PRAISE)); }
          if (H.items.length === 8) K.wait(1200).then(() => cap('The new house looks wonderful! Tap the swing to go and play in the backyard.'));
        },
      });
      T.btn(root, v, v.tall ? 600 : 1120, v.tall ? v.bot - 170 : 640, `<g transform="scale(.8)">${T.PIC.yard}</g>`, v.tall ? 'go play' : '', () => K.go('yard'), { r: v.tall ? 78 : 40, fill: 'url(#gBtnMint)' });
      K.hintOnce('house', 'This is the new house! Pull things out of the tray and put them on the house. Tap the wall or the roof to paint it.');
    },
  };

  /* ===================== BACKYARD ===================== */
  K.scenes.yard = {
    enter(root) {
      const v = T.view(), cs = v.tall ? 1.6 : 0.9, Y = T.state('yardg', { sand: 0 });
      const HZ = v.tall ? v.Y(0.3) : 380;
      T.bg(root, `${A.hills(HZ - 10)}${A.groundRect(HZ)}
        <g transform="translate(${v.tall ? 300 : 210} ${HZ + 14}) scale(${v.tall ? 0.66 : 0.4})">${T.houseSvg()}</g>
        <g transform="translate(0 ${HZ + 22}) scale(${cs})">${A.fence(v.tall ? 330 : 440, 1200 / cs + 60, 0)}</g>
        <g transform="translate(${v.tall ? 1060 : 1120} ${HZ + 30})">${A.tree(0, cs * 1.1)}</g>`);
      const eqG = K.g('', root);
      const cap = T.caption(root, v);
      T.back(root, v);
      const band = v.tall ? [v.Y(0.46), v.Y(0.92)] : [500, 740];
      const P = v.tall
        ? { swing: [290, v.Y(0.5)], slide: [880, v.Y(0.5)], tramp: [250, v.Y(0.69)], sand: [930, v.Y(0.69)], pool: [600, v.Y(0.6)], ball: [600, v.Y(0.73)] }
        : { swing: [170, 560], slide: [430, 570], tramp: [690, 580], sand: [950, 575], pool: [560, 700], ball: [830, 700] };
      const C = T.cast(root, v, { band, start: v.tall ? [v.Y(0.85), v.Y(0.92)] : [690, 735], s: v.tall ? 1 : 0.55, xs: [80, 1120], drop: (a) => { const e = EQ.find((q) => K.dist(a.x, a.y, q.x, q.y) < 150 * cs); if (e && a.kind === 'girl') use(e, a); } });
      const hop = async (a, n, h, sfx) => { const y0 = a.y; for (let k = 0; k < n; k++) { K.audio.sfx(sfx); await K.tween(520, (t) => a.setPos(a.x, y0 - Math.sin(t * Math.PI) * h), 'linear'); } a.setPos(a.x, y0); };
      const EQ = [];
      const add = (id, word, art, fn) => {
        const [x, y] = P[id], g = K.g(art, eqG, { transform: `translate(${x} ${y}) scale(${cs})` });
        const e = { id, word, x, y, g, fn, on: false }; EQ.push(e);
        K.tap(g, () => { T.word(v, word, x, y - 280 * cs); const a = C.near(x, y, 'girl'); if (a) use(e, a); });
        return e;
      };
      const use = async (e, a) => {
        if (e.on || a.busy) return;
        e.on = true; a.busy = true; a.stop();
        await e.fn(e, a);
        a.busy = false; e.on = false; a.happy(); a.play('a-hop', 450);
      };
      // swing
      const sw = add('swing', 'swing', `<path d="M-120 0 L-80 -230 H80 L120 0 M-60 0 L-80 -230 M60 0 L80 -230" fill="none" stroke="#e0609a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><g class="seat"><path d="M-26 -226 V-70 M26 -226 V-70" stroke="#9a7fe0" stroke-width="5"/><rect x="-36" y="-74" width="72" height="14" rx="6" fill="#ffd166" stroke="#e6a52e" stroke-width="3"/></g><circle cy="-110" r="130" fill="#fff" opacity="0"/>`, async (e, a) => {
        const seat = e.g.querySelector('.seat'), s0 = a.s;
        await C.go(a, e.x, e.y + 10, 460);
        let t = 0; K.voice.say('Swing high!');
        await K.tween(5200, (k) => {
          t = k; const th = Math.sin(k * Math.PI * 5) * 26 * Math.sin(k * Math.PI);
          seat.setAttribute('transform', `rotate(${th.toFixed(1)} 0 -226)`);
          const r = (th * Math.PI) / 180; a.setPos(e.x - Math.sin(r) * 160 * cs, e.y - 226 * cs + Math.cos(r) * 172 * cs);
        }, 'linear');
        seat.removeAttribute('transform'); a.s = s0; a.setPos(e.x + 20, e.y + 20);
      });
      // slide
      add('slide', 'slide', `<path d="M-90 0 V-200 M-50 0 V-200 M-90 -40 H-50 M-90 -80 H-50 M-90 -120 H-50 M-90 -160 H-50" stroke="#9a7fe0" stroke-width="9" stroke-linecap="round"/><rect x="-100" y="-212" width="70" height="16" rx="6" fill="#ffd166" stroke="#e6a52e" stroke-width="3"/><path d="M-40 -204 Q30 -190 60 -80 Q76 -20 130 -10" stroke="#7fc4ff" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-40 -204 Q30 -190 60 -80 Q76 -20 130 -10" stroke="#bfe6ff" stroke-width="12" fill="none" stroke-linecap="round"/><circle cy="-100" r="130" fill="#fff" opacity="0"/>`, async (e, a) => {
        await C.go(a, e.x - 70 * cs, e.y + 10, 460);
        await K.tween(700, (t) => a.setPos(e.x - 66 * cs, e.y - t * 196 * cs), 'linear');
        K.audio.sfx('swoosh'); K.voice.say('Wheee!');
        await K.tween(800, (t) => { const u = t * t; a.setPos(e.x + K.lerp(-40, 130, t) * cs, e.y + K.lerp(-196, 0, Math.min(1, u * 0.5 + t * 0.5)) * cs); }, 'linear');
        a.setPos(e.x + 150 * cs, e.y + 16);
      });
      // trampoline
      add('tramp', 'trampoline', `<path d="M-90 -40 V0 M90 -40 V0 M-40 -30 V6 M40 -30 V6" stroke="#9a7fe0" stroke-width="9" stroke-linecap="round"/><ellipse cy="-46" rx="110" ry="30" fill="#5a4a7a" stroke="#ff8fc0" stroke-width="10"/><circle cy="-40" r="110" fill="#fff" opacity="0"/>`, async (e, a) => {
        await C.go(a, e.x, e.y - 30 * cs, 460); a.setPos(e.x, e.y - 50 * cs);
        K.voice.say('Boing, boing, boing!');
        await hop(a, 5, 190 * cs, 'boing');
        a.setPos(e.x + 130 * cs, e.y + 20);
      });
      // sandbox with a sandcastle that grows
      const castle = () => `${Array.from({ length: Math.min(Y.sand, 5) }, (_, k) => `<g transform="translate(${(k - (Math.min(Y.sand, 5) - 1) / 2) * 34} -34)"><rect x="-13" y="-30" width="26" height="34" fill="#f0d08a" stroke="#d0a85a" stroke-width="2"/><path d="M-13 -30 v-8 h7 v8 h6 v-8 h7 v8 h6 v-8" fill="#f0d08a" stroke="#d0a85a" stroke-width="2"/></g>`).join('')}`;
      const sb = add('sand', 'sandbox', `<path d="M-120 -40 H120 L140 6 H-140Z" fill="#ffe6a8" stroke="#c99a72" stroke-width="10" stroke-linejoin="round"/><g class="cas">${castle()}</g><path d="M70 -30 l10 -30 h24 l10 30Z" fill="#ff7fb2" stroke="#e0609a" stroke-width="3"/><circle cy="-30" r="120" fill="#fff" opacity="0"/>`, async (e, a) => {
        await C.go(a, e.x - 150 * cs, e.y + 6, 460); a.faceTo(e.x);
        Y.sand = Y.sand >= 5 ? 1 : Y.sand + 1; K.save.write(); K.audio.sfx('pop');
        e.g.querySelector('.cas').innerHTML = castle(); K.replay(e.g.querySelector('.cas'), 'pop', 500);
        cap(Y.sand === 1 ? 'One sand tower! Wet sand sticks together, so it can hold a shape.' : `${Y.sand} sand towers!`);
        await K.wait(900);
      });
      // pool
      add('pool', 'pool', `<ellipse cy="-10" rx="130" ry="44" fill="#ff9ec7" stroke="#e0609a" stroke-width="6"/><ellipse cy="-14" rx="112" ry="32" fill="#9fdcff"/><ellipse cx="-30" cy="-22" rx="50" ry="10" fill="#dff4ff" opacity=".7"/>`, async (e, a) => {
        await C.go(a, e.x, e.y - 14, 460);
        K.voice.say('Splash!');
        for (let k = 0; k < 3; k++) { K.fx.drops(e.x, e.y - 30 * cs, 12, '#bfe8ff'); await hop(a, 1, 60 * cs, 'splash'); }
        a.setPos(e.x, e.y + 60 * cs);
      });
      // ball: tap to pass it around
      const ball = K.g(`<g class="in"><g transform="scale(1.1)">${I.ball}</g></g><circle r="60" fill="#fff" opacity="0"/>`, root), bp = { x: P.ball[0], y: P.ball[1] };
      let passes = 0, flying = false;
      K.place(ball, bp.x, bp.y, cs);
      K.tap(ball, async () => {
        if (flying) return;
        const a = K.pick(C.free().filter((q) => K.dist(q.x, q.y, bp.x, bp.y) > 120)); if (!a) return;
        flying = true; K.audio.sfx('boing');
        const x0 = bp.x, y0 = bp.y, x1 = a.x + 60 * a.s, y1 = a.y - 20;
        await K.tween(700, (t) => { bp.x = K.lerp(x0, x1, t); bp.y = K.lerp(y0, y1, t) - Math.sin(t * Math.PI) * 260 * cs; K.place(ball, bp.x, bp.y, cs, t * 360); }, 'linear');
        bp.y = y1; K.place(ball, bp.x, bp.y, cs);
        a.happy(); a.play('a-jump', 700); passes++;
        T.word(v, String(passes), bp.x, bp.y - 200 * cs, { sayText: `${passes} ${passes === 1 ? 'pass' : 'passes'}` });
        if (passes === 10) { K.audio.sfx('fanfare'); T.daily('yard-ball', 1, bp.x, bp.y - 100); }
        flying = false;
      });
      void sw; void sb;
      K.hintOnce('yard', 'Welcome to the backyard! Tap the swing, the slide or the trampoline, and a princess will play. Tap the ball to pass it around!');
    },
  };
})();
