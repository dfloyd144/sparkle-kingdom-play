/* Animals: rides (an animal and a color for every princess), the rainbow slide (stay close to your unicorn),
   the cat and dog families (name her, get licks, hold and feed the babies), and the animal watch (camera, day and night). */
(function () {
  const A = K.art, I = A.icons, T = K.town, sh = K.shade;
  const clouds = (v, n = 4) => Array.from({ length: n }, (_, k) => `<g transform="translate(${130 + k * 330} ${v.top + (v.tall ? 330 : 190) + (k % 2) * (v.tall ? 150 : 50)}) scale(${v.tall ? 1.5 : 0.9})" opacity=".9">${A.cloud(1)}</g>`).join('');
  const meadow = (v, HY) => `${clouds(v)}<rect x="-900" y="${HY}" width="3000" height="2800" fill="#8fdc9a"/><rect x="-900" y="${HY}" width="3000" height="${v.tall ? 30 : 18}" fill="#a9e8b0"/>${Array.from({ length: 14 }, (_, k) => `<g transform="translate(${(k * 331) % 1180 + 10} ${HY + 60 + ((k * 197) % 700) * (v.tall ? 1.6 : 0.36)}) scale(${v.tall ? 1.5 : 0.8})">${A.flowerHead(T.COL[k % 7][1], 9)}</g>`).join('')}`;
  const arrow = `<g class="bob"><path d="M-22 -20 H22 L0 14Z" fill="#ffd166" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>`;

  /* ---------- animal rides ---------- */
  const RIDE = [
    ['unicorn', 'unicorn', null, 'Unicorns are make-believe. But a narwhal has a real horn. It is a very long tooth!'],
    ['horse', 'horse', [-10, -64], 'A horse can sleep standing up.'],
    ['zebra', 'zebra', [-10, -64], 'Every zebra has its own stripes, like your fingerprints.'],
    ['giraffe', 'giraffe', [40, -168], 'A giraffe has seven neck bones. So do you!'],
    ['elephant', 'elephant', [-8, -76], 'An elephant uses its trunk to drink, to smell and to hug.'],
    ['rhino', 'rhino', [-6, -66], 'A rhino horn is made of the same stuff as your fingernails.'],
    ['tiger', 'tiger', [-8, -50], 'Tigers love to swim. No two tigers have the same stripes.'],
    ['lion', 'lion', [-8, -50], 'A lion can roar so loud that you can hear it five miles away.'],
    ['reindeer', 'reindeer', [-6, -64], 'Girl reindeer and boy reindeer both grow antlers.'],
    ['duck', 'duck', [-12, -50], 'Duck feathers are waterproof. Water rolls right off!'],
    ['frog', 'frog', [0, -48], 'A frog drinks water through its skin.'],
    ['caterpillar', 'caterpillar', [-15, -44], 'A caterpillar turns into a butterfly inside a chrysalis.'],
    ['butterfly', 'butterfly', [0, -50], 'A butterfly tastes with its feet.'],
    ['piglet', 'pig', [-8, -52], 'Pigs are very smart. They can learn their own names.'],
  ];
  const MS = 2.6;
  const mount = (m, look) => {
    const r = m && RIDE.find((q) => q[0] === m.t); if (!r) return A.princess(look);
    const uni = m.t === 'unicorn', [sx, sy] = uni ? [-20, -196] : [r[2][0] * MS, r[2][1] * MS];
    const body = uni ? A.unicorn({ mane: m.c % K.data.MANES.length, acc: [] }) : `<g transform="scale(${MS})">${T.animal(m.t, T.COL[m.c % 8][1])}</g>`;
    return `${body}<g transform="translate(${sx} ${sy + 84})"><g clip-path="url(#cRide)">${A.princess(look)}</g></g>`;
  };
  const CLIP = `<defs><clipPath id="cRide"><rect x="-220" y="-420" width="440" height="336"/></clipPath></defs>`;

  K.scenes.rides = {
    noCare: true,
    enter(root) {
      const v = T.view(), tall = v.tall, S = K.save.data, HY = tall ? v.Y(0.3) : 330;
      const R = T.state('rides', { m: {} }); if (!R.m || typeof R.m !== 'object') R.m = {};
      S.looks.forEach((_, i) => { if (R.m[i] === undefined) R.m[i] = { t: RIDE[i === 0 ? 0 : (i * 3 + 1) % RIDE.length][0], c: i % 7 }; });
      T.bg(root, CLIP + meadow(v, HY), 'url(#gSky)');
      T.back(root, v);
      const cap = T.caption(root, v);
      let sel = null;
      const C = T.cast(root, v, { band: tall ? [HY + 330, v.bot - 670] : [545, 640], xs: [130, 1070], s: tall ? 0.78 : 0.4, pets: false, wander: !tall, art: (i, look) => mount(R.m[i], look), tap: (a) => pick(a) });
      // on a phone the riders stand in rows of three, so the big animals do not hide each other
      if (tall) C.girls.forEach((a, k) => { const rows = Math.ceil(C.girls.length / 3), r = Math.floor(k / 3), inRow = Math.min(3, C.girls.length - r * 3); a.setPos(600 + ((k % 3) - (inRow - 1) / 2) * 340, rows === 1 ? (C.band[0] + C.band[1]) / 2 : K.lerp(C.band[0], C.band[1], r / (rows - 1))); });
      const ring = K.g(arrow, root, { 'pointer-events': 'none' });
      const draw = (a) => { a.anim.innerHTML = mount(R.m[a.i], S.looks[a.i]); K.save.write(); a.happy(); a.play('a-hop', 450); K.fx.sparkle(a.x, a.y - 200 * a.s, { n: 10, spread: 90 }); };
      const pick = (a) => { sel = a; K.audio.sfx('pop'); a.play('a-hop', 450); const m = R.m[a.i]; rowUI.set(m ? RIDE.findIndex((q) => q[0] === m.t) + 1 : 0); K.voice.say(a.name); };
      K.every(() => { if (sel) K.place(ring, sel.x, sel.y - (R.m[sel.i] ? (R.m[sel.i].t === 'giraffe' ? 700 : 560) : 320) * sel.s, tall ? 1.6 : 1); });
      const items = [{ id: null, word: 'walk', art: `<g transform="translate(0 36) scale(.3)">${A.princess(S.looks[S.cur] || S.looks[0])}</g>` }].concat(RIDE.map((r) => ({ id: r[0], word: r[1], fact: r[3], art: r[0] === 'unicorn' ? I.unicorn : `<g transform="translate(0 ${r[0] === 'giraffe' ? 40 : 28}) scale(${r[0] === 'giraffe' ? 0.42 : 0.72})">${T.animal(r[0], T.COL[(RIDE.indexOf(r) * 3) % 7][1])}</g>` })));
      const rowUI = T.row(root, v, tall ? v.bot - 570 : 704, items, (it) => {
        if (!it.id) { R.m[sel.i] = null; draw(sel); return; }
        R.m[sel.i] = { t: it.id, c: R.m[sel.i] ? R.m[sel.i].c : sel.i % 7 }; draw(sel); K.audio.sfx(it.id === 'duck' ? 'quack' : it.id === 'unicorn' || it.id === 'horse' || it.id === 'zebra' ? 'neigh' : 'boing'); cap(it.fact);
      }, tall ? { per: 6, gap: 160, r: 62 } : { per: 15, gap: 70, r: 32 });
      T.swatches(root, v, tall ? v.bot - 380 : 772, (c, name, k) => { if (!R.m[sel.i]) return; R.m[sel.i].c = k; draw(sel); }, tall ? {} : { x: 470, r: 20, gap: 52 });
      const all = (fn) => C.girls.forEach((a, k) => { if (!a.dragging) fn(a, k); });
      const gallop = () => {
        K.audio.sfx('neigh'); K.audio.sfx('whoosh'); K.emit('unicorn', { act: 'ride' }); cap('Ready, set, gallop!');
        all((a, k) => { if (a.busy) return; a.busy = true; const y = a.y; C.go(a, C.xs[1], y, 900).then(() => C.go(a, C.xs[0], y, 900)).then(() => C.go(a, 250 + ((k * 211) % 700), y, 600)).then(() => { a.busy = false; }); });
        T.daily('rides', 2, 600, v.M);
      };
      const jump = () => { K.audio.sfx('boing'); all((a, k) => K.wait(k * 90).then(() => { a.happy(); a.play('a-jump', 700); })); };
      if (tall) T.bar(root, v, [[I.play, 'gallop', gallop, 'url(#gBtnGold)'], [I.arrowR ? `<g transform="rotate(-90)">${I.arrowR}</g>` : I.star, 'jump', jump, 'url(#gBtnMint)']]);
      else { T.btn(root, v, 800, 768, I.play, '', gallop, { r: 28, fill: 'url(#gBtnGold)' }); T.btn(root, v, 880, 768, `<g transform="rotate(-90)">${I.arrowR}</g>`, '', jump, { r: 28, fill: 'url(#gBtnMint)' }); }
      pick(C.me);
      K.hintOnce('rides', 'Animal rides! Tap a princess. Then pick an animal for her to ride, and pick its color.');
    },
  };

  /* ---------- the rainbow slide ---------- */
  const BAND = [['red', '#ff5a6e'], ['orange', '#ff9a4a'], ['yellow', '#ffd23f'], ['green', '#6fd08a'], ['blue', '#6cb6ff'], ['indigo', '#6a7bf0'], ['violet', '#b48cf2']];
  const RFACTS = ['A rainbow has seven colors. Red is always on the outside.', 'You see a rainbow when the sun shines through raindrops.', 'To find a rainbow, stand with the sun behind you.', 'A double rainbow has its colors backwards!', 'From an airplane, a rainbow can look like a whole circle.'];
  K.scenes.rainbow = {
    noCare: true,
    enter(root) {
      const v = T.view(), tall = v.tall, S = K.save.data;
      const cx = 600, cy = tall ? v.Y(0.62) : 690, R = tall ? 470 : 280, w = tall ? 28 : 17, RR = R + 3.5 * w, TH = 1.45, s = tall ? 0.62 : 0.4;
      const P = (t) => ({ x: cx + RR * Math.sin(t * TH), y: cy - RR * Math.cos(t * TH) });
      const puff = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${A.cloud(1)}</g>`;
      T.bg(root, `${clouds(v, 3)}<g fill="none">${BAND.map(([, c], k) => { const r = R + (3 - k) * w; return `<path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}" stroke="${c}" stroke-width="${w + 1}"/>`; }).join('')}</g>
        <rect x="-900" y="${cy + (tall ? 40 : 24)}" width="3000" height="2800" fill="#fff" opacity=".92"/>${[-560, -330, -90, 150, 390, 620].map((dx, k) => puff(cx + dx, cy + (tall ? 30 : 16) + (k % 2) * 14, tall ? 2.4 : 1.5)).join('')}`, 'url(#gSky)');
      const front = K.g(puff(cx, cy - RR - (tall ? 10 : 6), tall ? 1.5 : 1), root, { 'pointer-events': 'none', opacity: 0.95 });
      T.back(root, v);
      const cap = T.caption(root, v);
      const C = T.cast(root, v, { band: tall ? [cy + 230, v.bot - 330] : [745, 785], xs: tall ? [110, 1090] : [120, 1000], s: tall ? 0.95 : 0.38, maxPets: 2, tap: (a) => up(a) });
      const R0 = T.state('rainbowSlide', { n: 0 });
      let cur = null, uni = null, t = 0, ut = 0, warned = false, auto = false, count = 0;
      const sparkle = new K.Unicorn(root, S.unicorn, tall ? 1040 : 1090, tall ? cy + 150 : 740, s * 0.95); sparkle.faceTo(0);
      let spBusy = false;
      K.tap(sparkle.root, () => {
        if (spBusy) return; spBusy = true; K.audio.sfx('neigh'); const hx = sparkle.x, hy = sparkle.y;
        K.tween(1900, (e) => { const p = P(e); sparkle.setPos(p.x, p.y); K.fx.sparkle(p.x, p.y - 60 * s, { n: 1, spread: 40 }); }, 'in').then(() => { K.fx.poof(P(1).x, P(1).y); K.audio.sfx('whoosh'); return K.tween(500, (e) => sparkle.setPos(K.lerp(P(1).x, hx, e), K.lerp(P(1).y, hy, e))); }).then(() => { spBusy = false; sparkle.happy(); });
      });
      const up = (a) => {
        if (cur) { K.voice.say('One at a time on the rainbow!'); cur.play('a-wave', 700); return; }
        cur = a; a.busy = true; a.stop(); t = 0; ut = 0; warned = false; auto = false; K.audio.sfx('whoosh'); K.fx.poof(a.x, a.y - 100 * a.s);
        a.home = { x: a.x, y: a.y, s: a.s }; a.s = s; a.setPos(P(0).x, P(0).y); a.place(); root.insertBefore(a.root, front);
        uni = new K.Unicorn(root, { mane: (a.i * 2 + 1) % K.data.MANES.length, acc: [] }, P(0).x - 130 * s, P(0).y - 200 * s, s * 0.7); uni.root.setAttribute('pointer-events', 'none');
        cap(`${a.name} is at the top! Drag her down the rainbow. Stay close to her unicorn!`, { keep: true });
        if (!a.slideDrag) {
          a.slideDrag = true;
          K.drag(a.root, {
            start: () => cur === a && !auto,
            move: (p, dx, dy, moved) => { if (!moved || cur !== a) return; const want = K.clamp(Math.atan2(p.x - cx, cy - p.y) / TH, 0, 1); const lim = Math.min(1, ut + 0.3); if (want > lim && !warned) { warned = true; K.audio.sfx('neigh'); T.word(v, 'Wait for me!', uni.x, uni.y - 320 * uni.s, { size: tall ? 56 : 34 }); } t = Math.max(t, Math.min(want, lim)); },
            tap: () => { if (cur !== a || auto) return; auto = true; const t0 = t; K.audio.sfx('swoosh'); K.tween(2600 * (1 - t0) + 300, (e) => { t = K.lerp(t0, 1, e); }, 'linear'); },
          });
        }
      };
      const land = () => {
        const a = cur, u = uni; cur = null; uni = null; count++; R0.n++; K.save.write();
        K.audio.sfx('splash'); K.fx.poof(P(1).x, P(1).y); K.fx.sparkle(P(1).x, P(1).y - 60, { n: 16, spread: 120 }); K.emit('unicorn', { act: 'ride' });
        K.fx.number(count, P(1).x - 100, P(1).y - 260 * s, { sayText: count === 1 ? 'One slide!' : `${count} slides!` });
        a.s = a.home.s; C.g.appendChild(a.root); a.setPos(K.clamp(P(1).x, C.xs[0], C.xs[1]), C.band[0]); a.place(); a.happy(); a.play('a-jump', 700); a.busy = false; C.go(a, a.home.x, a.home.y);
        K.tween(900, (e) => u.setPos(K.lerp(P(1).x, P(1).x + 300, e), P(1).y - 200 * s - e * 500), 'in').then(() => u.root.remove());
        K.wait(1500).then(() => cap(RFACTS[(R0.n - 1) % RFACTS.length]));
        if (count === 3) T.daily('rainbow', 3, 600, v.M);
      };
      K.every((dt) => {
        if (!cur) return;
        ut = Math.min(t, ut + dt * 0.5);
        const p = P(t), q = P(ut); cur.setPos(p.x, p.y); uni.setPos(q.x - 130 * s * Math.cos(ut * TH), q.y - 190 * s);
        if (Math.random() < 0.3 && t > 0.02 && t < 0.99) K.fx.sparkle(p.x, p.y - 30 * s, { n: 1, spread: 30 });
        if (t >= 0.985 && ut >= 0.93) land();
      });
      K.hintOnce('rainbow', 'The rainbow slide! Tap a princess to send her to the top. Then drag her down the rainbow. Go slowly, so her unicorn can keep up!');
    },
  };

  /* ---------- the cat and dog families ---------- */
  const FAM = {
    cat: { names: ['Whiskers', 'Mittens', 'Luna', 'Pumpkin', 'Cookie', 'Daisy', 'Shadow', 'Peaches'], baby: 'kitten', sound: 'Meow!', food: 'milk', fact: 'A baby cat is called a kitten. Kittens are born with their eyes closed.' },
    dog: { names: ['Biscuit', 'Buddy', 'Coco', 'Maple', 'Scout', 'Poppy', 'Teddy', 'Waffles'], baby: 'puppy', sound: 'Woof!', food: 'bone', fact: 'A baby dog is called a puppy. A dog can smell much better than you can.' },
    pit: { names: ['Blue', 'Roxy', 'Nala', 'Honey', 'Duke', 'Pepper', 'Rocky', 'Moose'], baby: 'puppy', sound: 'Woof!', food: 'bone', art: 'pitbull', word: 'pit bull', fact: 'A pit bull is a strong dog with a great big smile. Pit bull puppies love to cuddle.' },
  };
  const FUR = [['orange', '#ffb36b'], ['gray', '#b9bcc9'], ['black', '#5a5468'], ['white', '#ffffff'], ['brown', '#b8855a'], ['yellow', '#f2d08a'], ['pink', '#ffb8d9'], ['spotted', 'spots']];
  const SPOTS = [[-16, -26, 6], [6, -20, 7], [-2, -38, 5], [18, -34, 4.5], [-24, -40, 4], [10, -62, 4.5], [-8, -70, 3.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5a5468" opacity=".85"/>`).join('');
  const fur = (kind, c) => { const art = FAM[kind].art || kind; return FUR[c][1] === 'spots' ? A.pet(art, '#ffffff') + SPOTS : A.pet(art, FUR[c][1]); };
  const KINDS = ['cat', 'dog', 'pit'];
  const FOOD = { milk: `<ellipse cy="8" rx="30" ry="12" fill="#9fd2ff" stroke="#6ca8e0" stroke-width="3"/><ellipse cy="2" rx="24" ry="8" fill="#fff"/>`, bone: `<g transform="rotate(-20)"><rect x="-20" y="-6" width="40" height="12" rx="4" fill="#fff" stroke="#d9c9a8" stroke-width="3"/>${[[-22, -7], [-22, 7], [22, -7], [22, 7]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#d9c9a8" stroke-width="3"/>`).join('')}<rect x="-20" y="-4" width="40" height="8" fill="#fff"/></g>` };

  K.scenes.petfam = {
    enter(root) {
      const v = T.view(), tall = v.tall, cs = tall ? 1.7 : 1;
      const PF = T.state('petfam', { kind: 'cat', cat: { name: 0, c: 0, n: 3 }, dog: { name: 0, c: 4, n: 3 } });
      const DEF = { cat: 0, dog: 4, pit: 1 }, fam = (k) => PF[k] || (PF[k] = { name: 0, c: DEF[k], n: 3 });   // the pit bull family came later: older saves get it here
      const kind = KINDS.includes(PF.kind) ? PF.kind : 'cat', F = FAM[kind], me = fam(kind);
      const FY = tall ? v.Y(0.5) : 520, BX = tall ? 600 : 380, BY = FY + (tall ? 150 : 70);
      T.bg(root, `<rect x="-900" y="${FY}" width="3000" height="2800" fill="#e8c9a0"/><rect x="-900" y="${FY}" width="3000" height="${tall ? 22 : 14}" fill="#fff" opacity=".8"/>
        <g transform="translate(${tall ? 600 : 880} ${FY - (tall ? 420 : 250)}) scale(${cs})"><rect x="-110" y="-110" width="220" height="200" rx="16" fill="#bfe6ff" stroke="#fff" stroke-width="14"/><path d="M0 -110 V90 M-110 -10 H110" stroke="#fff" stroke-width="8"/><g transform="translate(50 -50) scale(.4)">${A.sun()}</g></g>
        <g transform="translate(${BX} ${BY}) scale(${cs})"><ellipse cy="10" rx="230" ry="34" fill="#5a3d7a" opacity=".12"/><path d="M-220 -40 Q-230 30 -180 30 H180 Q230 30 220 -40Z" fill="#d9a86a" stroke="#b08040" stroke-width="5"/><path d="M-216 -30 H216 M-210 -8 H210 M-196 12 H196" stroke="#b08040" stroke-width="3" opacity=".6"/><ellipse cy="-40" rx="220" ry="26" fill="#ffd6ea" stroke="#ff9ec7" stroke-width="4"/></g>`, '#fff0f6');
      T.back(root, v);
      const cap = T.caption(root, v);
      const famG = K.g('', root), frontG = K.g('', root);
      const C = T.cast(frontG, v, { band: tall ? [BY + 330, v.bot - 640] : [640, 720], xs: tall ? [120, 1080] : [640, 1120], s: tall ? 1 : 0.52, pets: false });
      const word = () => (me.n === 1 ? F.baby : kind === 'cat' ? 'kittens' : 'puppies');
      const tag = K.g('', root, { 'pointer-events': 'none' });
      const showName = () => { tag.innerHTML = A.label(F.names[me.name % 8], tall ? 54 : 32); K.place(tag, BX, BY - 290 * cs); };
      const mama = new K.Actor(famG, BX, BY - 46 * cs, cs * 2.1, 'pet'); mama.home = { x: BX, y: BY - 46 * cs };
      const babies = [];
      const slot = (k) => ({ x: BX + (k - (me.n - 1) / 2) * Math.min(70, 400 / me.n) * cs, y: BY + 6 * cs });
      const paint = () => { mama.anim.innerHTML = fur(kind, me.c); babies.forEach((b) => { b.anim.innerHTML = fur(kind, me.c); }); };
      const sitAll = () => babies.forEach((b, k) => { if (!b.held && !b.dragging) { const p = slot(k); b.walkTo(p.x, p.y, 500 * cs); } });
      const addBaby = (k, pop) => {
        const p = slot(k), b = new K.Actor(frontG, p.x, p.y, cs * 0.8, 'pet'); b.anim.innerHTML = fur(kind, me.c); babies.push(b);
        if (pop) K.replay(b.anim, 'pop-in', 500);
        K.makeDraggable(b, {
          clamp: (x, y) => ({ x: K.clamp(x, 60, 1140), y: K.clamp(y, FY - 200 * cs, v.bot - (tall ? 600 : 30)) }),
          lift: () => { b.held = null; },
          tap: () => { if (b.held) { b.held = null; sitAll(); return; } b.play('a-hop', 450); K.audio.sfx('giggle'); T.word(v, F.baby, b.x, b.y - 90 * cs); },
          drop: () => {
            const g = C.girls.filter((a) => !babies.some((q) => q.held === a)).sort((p1, p2) => K.dist(p1.x, p1.y - 100 * p1.s, b.x, b.y) - K.dist(p2.x, p2.y - 100 * p2.s, b.x, b.y))[0];
            if (g && K.dist(g.x, g.y - 100 * g.s, b.x, b.y) < 230 * g.s) { b.held = g; g.happy(); K.fx.hearts(g.x, g.y - 220 * g.s); K.audio.sfx('giggle'); C.say(g, K.pick(['So soft!', 'Hello, little one!', `I love this ${F.baby}!`])); K.emit('pet', { act: 'hold' }); } else sitAll();
          },
        });
        return b;
      };
      for (let k = 0; k < me.n; k++) addBaby(k);
      paint(); showName();
      K.every(() => babies.forEach((b) => { if (b.held && !b.dragging) b.setPos(b.held.x, b.held.y - 96 * b.held.s); }));
      let busy = false;
      K.tap(mama.root, () => {
        if (busy) return; busy = true; const g = C.near(mama.x, mama.y, 'girl') || C.me; K.audio.sfx('giggle'); K.voice.say(F.sound);
        mama.walkTo(g.x - 110 * g.s, g.y + 4, 520 * cs).then(() => { mama.faceTo(g.x); mama.play('a-wiggle', 900); g.happy(); g.play('a-wiggle', 900); K.fx.hearts(g.x, g.y - 230 * g.s); cap(`Lick, lick! ${F.names[me.name % 8]} gives ${g.name} a kiss.`); C.say(g, 'That tickles!'); return K.wait(1400); })
          .then(() => mama.walkTo(mama.home.x, mama.home.y, 520 * cs)).then(() => { busy = false; });
      });
      const rename = () => { me.name = (me.name + 1) % 8; K.save.write(); showName(); K.replay(tag, 'pop', 400); K.audio.sfx('chime'); K.voice.say(`Her name is ${F.names[me.name]}.`); };
      const more = () => {
        if (me.n >= 6) { cap(`Six ${word()}! The basket is full.`); return; }
        me.n++; K.save.write(); const b = addBaby(me.n - 1, true); sitAll(); K.audio.sfx('sparkle'); K.fx.hearts(b.x, b.y - 60 * cs);
        K.fx.number(me.n, BX, BY - 380 * cs, { sayText: `${me.n} ${word()}! ${me.n - 1} and 1 more is ${me.n}.` });
      };
      let feeding = false;
      const feed = async () => {
        if (feeding) return; feeding = true;
        for (let k = 0; k < babies.length; k++) { const b = babies[k]; await T.toss(`<g>${FOOD[F.food]}</g>`, BX, v.tall ? v.bot - 300 : 700, b.x, b.y - 30 * cs, cs, 420); K.audio.sfx('count', k + 1); K.audio.sfx('munch'); b.play('a-hop', 450); K.fx.number(k + 1, b.x, b.y - 110 * cs, {}); }
        await K.wait(500); cap(`${me.n} ${word()}, and each one has 4 paws. ${me.n} times 4 is ${me.n * 4} paws!`); T.daily('petfam', 2, BX, BY - 200 * cs); K.emit('pet', { act: 'feed' }); feeding = false;
      };
      T.swatches(root, v, tall ? v.bot - 520 : 772, (c, name, k) => { me.c = k; K.save.write(); paint(); K.audio.sfx('sparkle'); }, Object.assign({ colors: FUR.map(([n, c]) => [n, c === 'spots' ? '#f4f0ff' : c]) }, tall ? {} : { x: 352, r: 20, gap: 50 }));
      const visit = KINDS.filter((k) => k !== kind).map((k) => [`<g transform="translate(0 24) scale(.62)">${fur(k, fam(k).c)}</g>`, FAM[k].word || k, () => { PF.kind = k; K.save.write(); K.go('petfam'); }, 'url(#gBtnLilac)']);
      T.bar(root, v, visit.concat([[I.book, 'name', rename], [I.heart, `new ${F.baby}`, more, 'url(#gBtnGold)'], [I.bowl, 'feed', feed, 'url(#gBtnMint)']]), tall ? { y: v.bot - 310 } : { x: 880, y: 760, words: false });
      cap(F.fact);
      K.hintOnce('petfam', 'Meet the mama cat and her kittens! Tap the mama for a lick. Drag a kitten to a princess to hold it. Tap the dog to visit the puppies, or the pit bull to visit her puppies.');
    },
  };

  /* ---------- the animal watch ---------- */
  const DAY = [['piglet', 'pig', '#ffb8d9', 'A pig rolls in mud to stay cool. Mud is pig sunscreen!'], ['elephant', 'elephant', '#b9bcc9', 'An elephant is the biggest animal on land.'], ['giraffe', 'giraffe', '#ffd23f', 'A giraffe is as tall as a two story house.', 0.62], ['zebra', 'zebra', '#ffffff', 'A group of zebras is called a dazzle.'], ['rhino', 'rhino', '#b9bcc9', 'A baby rhino is called a calf.'], ['tiger', 'tiger', '#ff9a4a', 'A tiger is the biggest cat in the world.'], ['lion', 'lion', '#f2c46a', 'Lions live in a family called a pride.'], ['duck', 'duck', '#ffffff', 'A baby duck is called a duckling.'], ['horse', 'horse', '#b8855a', 'A baby horse can walk one hour after it is born.'], ['turtle', 'turtle', '#6fd08a', 'A turtle carries its house on its back.'], ['fawn', 'deer', '#d9a86a', 'A baby deer is called a fawn. It has white spots.']];
  const NIGHT = [['wolf', 'wolf', '#9aa3b8', 'Wolves howl to say, here I am, to their family.', 1, { howl: true }], ['wolf', 'coyote', '#d9b98a', 'A coyote sings at night with yips and howls.', 0.85, { howl: true }], ['owl', 'owl', '#b8855a', 'An owl can turn its head almost all the way around.'], ['fox', 'fox', '#ff9a4a', 'A fox has whiskers on its legs to feel its way in the dark.'], ['frog', 'frog', '#6fd08a', 'Frogs sing at night. Each kind of frog has its own song.'], ['hedgehog', 'hedgehog', '#b8855a', 'A hedgehog rolls into a ball when it is shy.'], ['wolf', 'wolf pup', '#b9bcc9', 'A baby wolf is called a pup.', 0.6], ['bunny', 'rabbit', '#ffffff', 'A rabbit can see behind itself without turning its head.']];
  const CAM = `<rect x="-36" y="-22" width="72" height="50" rx="10" fill="#b48cf2" stroke="#8a66d0" stroke-width="4"/><rect x="-18" y="-34" width="30" height="14" rx="5" fill="#8a66d0"/><circle cy="4" r="16" fill="#dff4ff" stroke="#fff" stroke-width="5"/><circle cx="24" cy="-10" r="4" fill="#ffd166"/>`;

  K.scenes.safari = {
    enter(root, opts) {
      const v = T.view(), tall = v.tall, S = K.save.data, night = !!(opts && opts.night), cs = tall ? 1.7 : 1;
      const HY = tall ? v.top + 680 : 340, Y0 = HY + (tall ? 30 : 0), Y1 = tall ? v.bot - 560 : 650, TX = 600, TY = tall ? v.bot - 250 : 770, ts = tall ? 1.7 : 0.85;
      T.bg(root, `${night ? Array.from({ length: 36 }, (_, i) => `<circle cx="${(i * 137) % 1300 - 50}" cy="${v.top + 150 + ((i * 71) % Math.max(150, HY - v.top - 200))}" r="${2 + (i % 3)}" fill="#fff" class="twinkle" style="animation-delay:-${(i % 7) * 0.3}s"/>`).join('') : clouds(v, 3)}
        <path d="M-200 ${HY + 30} Q200 ${HY - (tall ? 190 : 110)} 600 ${HY} T1400 ${HY - 20} V${HY + 400} H-200Z" fill="${night ? '#3d4f8a' : '#a9e8b0'}"/><rect x="-900" y="${HY + 20}" width="3000" height="2800" fill="${night ? '#34447a' : '#8fdc9a'}"/>
        ${[[150, 0.2], [1050, 0.1], [420, 0.62], [900, 0.8]].map(([x, f], k) => `<g transform="translate(${x} ${K.lerp(Y0, Y1, f) + 30 * cs}) scale(${cs * (k % 2 ? 0.9 : 1.1)})" opacity="${night ? 0.55 : 1}">${k % 2 ? A.bush('#5fc27e', 1) : A.tree(0, 0.8)}</g>`).join('')}
        <g transform="translate(${tall ? 330 : 300} ${K.lerp(Y0, Y1, 0.45)}) scale(${cs})"><ellipse rx="130" ry="34" fill="${night ? '#5a78c0' : '#9fd8ff'}" stroke="${night ? '#46609e' : '#7fc4f0'}" stroke-width="5"/></g>`, night ? 'url(#gNight)' : 'url(#gSky)');
      T.back(root, v);
      const set = T.banner(root, v, '', tall ? 0 : 0);
      const list = K.shuffle(night ? NIGHT.slice(3) : DAY).slice(0, night ? 5 : 8).concat(night ? NIGHT.slice(0, 3) : []), n = list.length, cols = tall ? 2 : 4, rows = Math.ceil(n / cols);
      const ax = (k) => 600 + (k - (n - 1) / 2) * (tall ? 132 : 78), ay = tall ? v.top + 480 : 262;
      K.g(Array.from({ length: n }, (_, k) => `<rect x="${ax(k) - 30 * cs}" y="${ay - 34 * cs}" width="${60 * cs}" height="${68 * cs}" rx="6" fill="#fff" opacity=".35" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/>`).join(''), root, { 'pointer-events': 'none' });
      let got = 0;
      const show = () => set(got === n ? 'You photographed them all!' : `${got} of ${n} photos`);
      show();
      const things = list.map((q, k) => {
        const c = k % cols, r = Math.floor(k / cols), x = 110 + ((c + 0.5 + K.rand(-0.15, 0.15)) * 980) / cols, y = Y0 + 90 * cs + ((r + 0.5 + K.rand(-0.1, 0.1)) * (Y1 - Y0 - 60 * cs)) / rows, as = cs * 1.25 * (q[4] || 1);
        const art = `<g transform="scale(${Math.random() < 0.5 ? -1 : 1} 1)">${T.animal(q[0], q[2], q[5])}</g>`, el = K.g(`<g class="in">${art}</g><rect x="-60" y="-110" width="120" height="120" fill="#fff" opacity="0"/>`, root, { class: 'btn' });
        K.place(el, x, y, as);
        const o = { q, x, y, el, done: false };
        K.tap(el, () => {
          K.replay(el.firstChild, 'pop', 400);
          if (o.done) { T.word(v, q[1], x, y - 140 * as, { sayText: q[3] }); return; }
          o.done = true; const slot = got++; K.audio.sfx('clink');
          const fl = K.g(`<rect x="-900" y="-1500" width="3000" height="3800" fill="#fff"/>`, K.layers.fx, { 'pointer-events': 'none' }); K.tween(350, (e) => fl.setAttribute('opacity', 0.8 * (1 - e))).then(() => fl.remove());
          const photo = `<g transform="rotate(${K.irand(-6, 6)})"><rect x="-30" y="-34" width="60" height="68" rx="4" fill="#fff" stroke="#d9d1e6" stroke-width="2"/><rect x="-25" y="-29" width="50" height="46" fill="${night ? '#34447a' : '#bfe6ff'}"/><g transform="translate(0 12) scale(${0.4 * (q[4] || 1) * (q[0] === 'giraffe' ? 0.6 : 1)})">${art}</g></g>`;
          T.toss(photo, x, y - 60 * as, ax(slot), ay, cs, 600).then(() => { K.g(photo, root, { transform: `translate(${ax(slot)} ${ay}) scale(${cs})`, 'pointer-events': 'none' }); K.audio.sfx('pop'); });
          T.word(v, q[1], x, y - 140 * as, { sayText: `${q[1]}. ${q[3]}` }); show();
          if (got === n) K.wait(2600).then(() => { K.fx.confetti(50, 600, v.top); K.audio.sfx('fanfare'); T.daily(night ? 'safariN' : 'safari', 3, 600, v.M); });
        });
        return o;
      });
      /* the hide: a little tent to watch from. At night the wolf looks over, and everyone ducks inside. */
      const heads = S.looks.slice(0, 3).map((look, k) => `<g transform="translate(${(k - 1) * 46} ${-58 + Math.abs(k - 1) * 8}) scale(.34)">${A.princessHead(look)}</g>`).join('');
      const tent = K.g(`<path d="M-150 0 L0 -170 L150 0Z" fill="#ff9ec7" stroke="#e070a0" stroke-width="6" stroke-linejoin="round"/><path d="M-70 0 L0 -112 L70 0Z" fill="#5a3d7a"/><g class="heads">${heads}</g><path d="M-70 0 L0 -112 L-8 0Z" fill="#ffc2dd" stroke="#e070a0" stroke-width="4" stroke-linejoin="round"/><path d="M0 -170 V-200" stroke="#e070a0" stroke-width="5"/><path d="M0 -200 l34 12 l-34 12Z" fill="#ffd166"/>`, root, { transform: `translate(${TX} ${TY}) scale(${ts})`, class: 'btn' });
      const hd = tent.querySelector('.heads'), cap = T.caption(root, v);
      let hidden = false, looking = null, timer = 5, hides = 0;
      const duck = (ms) => { hidden = true; hd.setAttribute('display', 'none'); K.audio.sfx('giggle'); return K.wait(ms).then(() => { hidden = false; hd.setAttribute('display', ''); K.replay(hd, 'pop-in', 400); }); };
      K.tap(tent, () => {
        if (hidden) return;
        if (!looking) { duck(900); return; }
        const w = looking; looking = null; cap('Shh! Everyone is hiding.');
        duck(2400).then(() => { w.el.firstChild.firstChild.setAttribute('transform', `scale(${w.flip} 1)`); cap(`The ${w.q[1]} did not see us!`); K.fx.sparkle(TX, TY - 200 * ts, { n: 12, spread: 120 }); if (++hides === 3) T.daily('safariHide', 2, TX, TY - 260 * ts); timer = 7; });
      });
      if (night) {
        const wolves = things.filter((o) => o.q[5]);
        wolves.forEach((w) => { w.flip = w.x < TX ? -1 : 1; w.el.firstChild.firstChild.setAttribute('transform', `scale(${w.flip} 1)`); });
        K.every((dt) => {
          timer -= dt; if (timer > 0 || hidden) return;
          if (looking) { const w = looking; looking = null; timer = 8; w.el.firstChild.firstChild.setAttribute('transform', `scale(${w.flip} 1)`); cap(`The ${w.q[1]} waved hello and went back to singing.`); return; }
          const w = K.pick(wolves); if (!w) { timer = 99; return; }
          looking = w; timer = 6; w.el.firstChild.firstChild.setAttribute('transform', `scale(${-w.flip} 1)`); K.replay(w.el.firstChild, 'pop', 500); K.replay(tent, 'pop', 500); cap(`The ${w.q[1]} is looking this way. Tap the tent to hide!`);
        });
      }
      T.btn(root, v, tall ? 1050 : 1100, tall ? v.bot - 180 : 720, night ? I.sunUp : I.moon, tall ? (night ? 'day' : 'night') : '', () => K.go('safari', { night: !night }), { r: tall ? 70 : 42, fill: night ? 'url(#gBtnGold)' : 'url(#gBtnLilac)' });
      K.hintOnce(night ? 'safariN' : 'safari', night ? 'It is night. Tap an animal to take its picture. If a wolf or a coyote looks this way, tap the tent to hide!' : 'Animal watch! Tap an animal to take its picture. Tap the moon to come back at night.');
    },
  };

  T.place('animals', 'rides', 'animal rides', 'Let us go for a ride!', `<g transform="translate(4 30) scale(.82)">${A.zoo('rhino', '#b48cf2')}</g>`);
  T.place('animals', 'rainbow', 'rainbow slide', 'The rainbow slide!', `<g fill="none">${BAND.map(([, c], k) => `<path d="M${-40 + k * 5} 26 A${40 - k * 5} ${40 - k * 5} 0 0 1 ${40 - k * 5} 26" stroke="${c}" stroke-width="6"/>`).join('')}</g>`);
  T.place('animals', 'petfam', 'kittens and puppies', 'Kittens and puppies!', `<g transform="translate(-14 30) scale(.62)">${A.pet('cat', '#ffb36b')}</g><g transform="translate(20 34) scale(.5)">${A.pet('dog', '#b8855a')}</g>`);
  T.place('animals', 'safari', 'animal watch', 'Let us take pictures of animals!', `<g transform="scale(1.05)">${CAM}</g>`);
})();
