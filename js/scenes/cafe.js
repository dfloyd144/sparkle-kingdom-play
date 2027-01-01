/* Sparkle Cafe: read each order and make it: the cup size, the drink, and how many extras (later orders are sums).
   Pets get a pup cup, because real pets cannot have coffee or tea.
   Birthday party: pick the birthday princess, finish the fruit patterns, work out how many more candles the cake needs,
   blow them out, open presents, and share the fruit and cake. Everyone comes, pets too. */
(function () {
  const A = K.art, I = A.icons, T = K.town;
  const pic = (icon, s = 0.5) => `<g transform="scale(${s})">${icon}</g>`;

  /* ===================== CAFE ===================== */
  const SIZES = ['small', 'medium', 'large'];
  const DRINKS = [{ word: 'coffee', c: '#8a5a3c' }, { word: 'tea', c: '#e0a85a' }, { word: 'cocoa', c: '#6a4030' }, { word: 'pup cup', c: '#fff6e6' }];
  const EXTRA = {
    'sugar cubes': `<rect x="-9" y="-9" width="18" height="18" rx="3" fill="#fff" stroke="#c9b8de" stroke-width="2.5"/>`,
    marshmallows: `<rect x="-10" y="-8" width="20" height="16" rx="7" fill="#fff" stroke="#ffb3d4" stroke-width="2.5"/>`,
    treats: `<path d="M-8 -3 H8 M-8 3 H8" stroke="#e9b17a" stroke-width="7"/><circle cx="-9" cy="-4" r="4.5" fill="#e9b17a"/><circle cx="-9" cy="4" r="4.5" fill="#e9b17a"/><circle cx="9" cy="-4" r="4.5" fill="#e9b17a"/><circle cx="9" cy="4" r="4.5" fill="#e9b17a"/>`,
  };
  const ONE = { 'sugar cubes': 'sugar cube', marshmallows: 'marshmallow', treats: 'treat' };
  const cupArt = (cup, ex) => {
    if (cup.size < 0) return `<path d="M-46 -90 H46 L36 40 H-36Z" fill="none" stroke="#c9a6ff" stroke-width="5" stroke-dasharray="12 10" stroke-linejoin="round"/><text y="0" text-anchor="middle" font-size="70" fill="#c9a6ff">?</text>`;
    const k = [0.72, 0.92, 1.15][cup.size], d = cup.drink >= 0 ? DRINKS[cup.drink] : null;
    return `<g transform="scale(${k})"><path d="M-46 -90 H46 L36 40 H-36Z" fill="#fff" stroke="#c9a6ff" stroke-width="5" stroke-linejoin="round"/><path d="M-42 -40 H42 L39 0 H-39Z" fill="#ff8fc0"/><path d="${A.star(13)}" transform="translate(0 -20)" fill="#fff"/>
      <ellipse cy="-90" rx="46" ry="13" fill="${d ? d.c : '#f4f0fa'}" stroke="#c9a6ff" stroke-width="4"/>
      ${d ? Array.from({ length: cup.n }, (_, i) => `<g transform="translate(${((i % 4) - 1.5) * 21} ${-96 - Math.floor(i / 4) * 16})">${EXTRA[ex]}</g>`).join('') : ''}</g>`;
  };

  K.scenes.cafe = {
    enter(root) {
      const v = T.view(), cs = v.tall ? 1.6 : 0.85, CF = T.state('cafeg', { ok: 0, n: 0, day: '' });
      const CY = v.tall ? v.Y(0.42) : 370;
      T.bg(root, `<rect x="-900" y="${v.top - 400}" width="3000" height="${CY - v.top + 400}" fill="#ffe9f4"/>
        ${[150, 450, 750, 1050].map((x, i) => `<g transform="translate(${x} ${v.top + (CY - v.top) * 0.42}) scale(${cs * 0.9})"><path d="M0 -70 V-30" stroke="#b9a6d6" stroke-width="4"/><path d="M-34 -30 H34 L22 14 H-22Z" fill="${['#ff9ec7', '#ffd166', '#9fd2ff', '#a6eec0'][i]}"/><circle cy="20" r="16" fill="url(#gGlow)"/></g>`).join('')}`, '#f7dcec');
      const band = [CY + 46 * cs, CY + 46 * cs];
      const petG = K.g('', root);
      const C = T.cast(root, v, { band, s: v.tall ? 0.95 : 0.5, xs: [150, 1050], maxPets: 2, wander: false, petLayer: petG, petAt: (k) => ({ x: k ? 1120 : 80, y: CY + 44 * cs }) });
      // the counter, drawn in front of everyone's feet; the pets sit up on it
      K.g(`<rect x="-900" y="${CY - 6}" width="3000" height="${70 * cs}" fill="#fff8fd" stroke="#e8c8dc" stroke-width="5"/><rect x="-900" y="${CY + 64 * cs}" width="3000" height="2600" fill="#ffc2e2"/>
        ${Array.from({ length: 13 }, (_, i) => `<path d="${A.heart(1.6 * cs)}" transform="translate(${50 + i * 100} ${CY + 130 * cs})" fill="#fff" opacity=".5"/>`).join('')}`, root, { 'pointer-events': 'none' });
      root.appendChild(petG);
      const cap = T.caption(root, v);
      T.back(root, v);
      const cx = 600, cy = CY + (v.tall ? 150 : 70) * (v.tall ? 1 : 1), cupK = v.tall ? 2 : 0.95;
      const cupG = K.g('', root, { transform: `translate(${cx} ${cy + 20 * cupK}) scale(${cupK})`, 'pointer-events': 'none' });
      const arrow = K.g(`<g class="bob"><path d="M-22 -20 H22 L0 14Z" fill="#ff7fb2" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>`, root, { 'pointer-events': 'none' });
      let who = null, order = null, cup = { size: -1, drink: -1, n: 0 }, busy = false, qi = 0, toldPet = false;
      const queue = K.shuffle(C.list);
      const draw = () => { cupG.innerHTML = cupArt(cup, order ? order.ex : 'sugar cubes') + (cup.size >= 0 && cup.drink >= 0 ? `<g transform="translate(0 78)">${A.label(`${cup.n}`, 30)}</g>` : ''); };
      K.every(() => { if (who) K.place(arrow, who.x, C.top(who) - 30 * cs, v.tall ? 1.5 : 0.9); });
      const next = async () => {
        who = queue[qi++ % queue.length]; cup = { size: -1, drink: -1, n: 0 }; draw();
        const pet = who.kind === 'pet', lvl = Math.min(3, Math.floor(CF.ok / 3));
        const drink = pet ? 3 : K.irand(0, 2), size = K.irand(0, 2), n = lvl === 0 ? K.irand(0, 3) : K.irand(2, lvl >= 2 ? 6 : 5);
        const ex = pet ? 'treats' : drink === 2 ? 'marshmallows' : 'sugar cubes';
        let exText = n === 0 ? `no ${ex}` : n === 1 ? `1 ${ONE[ex]}` : `${n} ${ex}`;
        if (lvl >= 2 && n >= 2) { const a = K.irand(1, n - 1); exText = `${a} + ${n - a} ${ex}`; }
        order = { size, drink, n, ex, text: `${who.name} would like a ${SIZES[size]} ${DRINKS[drink].word} with ${exText}.` };
        who.happy(); who.play('a-hop', 450); K.audio.sfx('chime');
        if (pet && !toldPet) { toldPet = true; busy = true; cap('Real pets cannot have coffee or tea. Caffeine makes them sick! So our cafe makes them a special pup cup.'); await K.wait(7000); busy = false; }
        cap(order.text, { keep: true });
      };
      const serve = async () => {
        if (busy || !order) return;
        if (cup.size < 0 || cup.drink < 0) { cap('Pick a cup size and a drink first. ' + order.text, { keep: true }); return; }
        if (cup.size !== order.size) { K.audio.sfx('boing'); cap(`Almost! Check the cup size. ${order.text}`, { keep: true }); return; }
        if (cup.drink !== order.drink) { K.audio.sfx('boing'); cap(`Almost! Check the drink. ${order.text}`, { keep: true }); return; }
        if (cup.n !== order.n) { K.audio.sfx('boing'); cap(`Almost! Count the ${order.ex} again. ${order.text}`, { keep: true }); return; }
        busy = true; K.audio.sfx('swoosh');
        const art = `<g transform="scale(.6)">${cupArt(cup, order.ex)}</g>`;
        cupG.innerHTML = '';
        await T.toss(art, cx, cy - 40 * cupK, who.x, who.y - 150 * who.s, cupK * 0.8, 700);
        K.audio.sfx('bubble'); who.happy(); who.play('a-jump', 700); K.fx.hearts(who.x, C.top(who), 5);
        T.word(v, 'Thank you!', who.x, C.top(who) - 60 * cs);
        CF.ok++; if (CF.day !== T.today()) { CF.day = T.today(); CF.n = 0; }
        if (CF.n < 5) { CF.n++; K.fx.stars(1, who.x, who.y - 200 * who.s); }
        K.save.write();
        await K.wait(1900);
        busy = false; next();
      };
      /* ---------- controls ---------- */
      const set = (fn, word) => { if (busy) return; fn(); draw(); if (word) K.voice.say(word); };
      const P = v.tall
        ? { size: (k) => [300 + k * 300, v.bot - 660], drink: (k) => [195 + k * 270, v.bot - 430], minus: [330, v.bot - 190], plus: [540, v.bot - 190], serve: [860, v.bot - 190], r: 78 }
        : { size: (k) => [150 + k * 105, 590], drink: (k) => [520 + k * 105, 590], minus: [930, 590], plus: [1030, 590], serve: [1110, 700], r: 40 };
      SIZES.forEach((w, k) => { const [x, y] = P.size(k); T.btn(root, v, x, y, `<g transform="translate(0 ${10 + k * 4}) scale(${0.34 + k * 0.12})"><path d="M-46 -90 H46 L36 40 H-36Z" fill="#fff" stroke="#c9a6ff" stroke-width="7" stroke-linejoin="round"/><path d="M-42 -40 H42 L39 0 H-39Z" fill="#ff8fc0"/></g>`, w, () => set(() => { cup.size = k; }, w), { r: P.r }); });
      DRINKS.forEach((d, k) => { const [x, y] = P.drink(k); T.btn(root, v, x, y, `<path d="M-24 -6 H24 Q22 26 0 28 Q-22 26 -24 -6Z" fill="#fff" stroke="#c9a6ff" stroke-width="4"/><ellipse cy="-6" rx="24" ry="8" fill="${d.c}" stroke="#c9a6ff" stroke-width="3"/><path d="M24 2 q14 2 10 12 q-4 8 -14 6" fill="none" stroke="#c9a6ff" stroke-width="4"/>${k === 3 ? `<g transform="translate(0 12) scale(.5)">${I.paw}</g>` : `<path d="M-8 -18 q-5 -8 0 -14 M6 -18 q-5 -8 0 -14" stroke="#c9a6ff" stroke-width="3" fill="none" stroke-linecap="round"/>`}`, d.word, () => set(() => { if (cup.size < 0) cup.size = 1; cup.drink = k; }, d.word), { r: P.r }); });
      T.btn(root, v, P.minus[0], P.minus[1], `<path d="M-22 0 H22" stroke="#9a7fe0" stroke-width="10" stroke-linecap="round"/>`, 'take 1', () => set(() => { cup.n = Math.max(0, cup.n - 1); K.audio.sfx('pop'); }, String(Math.max(0, cup.n - 1))), { r: P.r * 0.9 });
      T.btn(root, v, P.plus[0], P.plus[1], `<path d="M-22 0 H22 M0 -22 V22" stroke="#9a7fe0" stroke-width="10" stroke-linecap="round"/>`, 'add 1', () => set(() => { if (cup.drink < 0) return; cup.n = Math.min(8, cup.n + 1); K.audio.sfx('pop'); }, cup.drink < 0 ? 'Pick a drink first' : String(Math.min(8, cup.n + 1))), { r: P.r * 0.9 });
      T.btn(root, v, P.serve[0], P.serve[1], `<g transform="scale(.9)">${I.bells}</g>`, 'serve', serve, { r: P.r, fill: 'url(#gBtnMint)' });
      K.hintOnce('cafe', 'Welcome to the Sparkle Cafe! Read the order. Pick the cup size, then the drink, then add the extras. Tap serve when it is ready.');
      K.wait(900).then(next);
    },
  };

  /* ===================== BIRTHDAY PARTY ===================== */
  const FRUIT = () => [['strawberry', pic(A.topping('strawberry'), 2.3)], ['banana', pic(A.topping('banana'), 2.3)], ['grape', pic(A.topping('grape'), 2.6)], ['blueberry', pic(A.topping('blueberry'), 2.8)], ['apple', pic(I.apple, 0.55)], ['cherries', pic(I.cherries, 0.55)]];
  const GIFTS = [['teddy', 'teddy bear', I.teddy], ['crown', 'crown', I.crown], ['book', 'book', I.book], ['wand', 'wand', I.wand], ['ball', 'ball', I.ball], ['unicorn', 'unicorn', I.unicorn], ['bells', 'bells', I.bells]];
  const balloons = `${[[-26, -30, '#ff9ec7'], [24, -44, '#9fd2ff'], [0, -4, '#ffd166'], [-40, 10, '#c9a6ff'], [40, 0, '#a6eec0']].map(([x, y, c]) => `<path d="M${x} ${y + 26} Q${x / 2} 60 0 110" stroke="#b9a6d6" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="24" ry="29" fill="${c}" stroke="${K.shade(c, -0.2)}" stroke-width="2"/><ellipse cx="${x - 7}" cy="${y - 9}" rx="6" ry="9" fill="#fff" opacity=".5"/>`).join('')}`;

  K.scenes.party = {
    enter(root) {
      const v = T.view(), cs = v.tall ? 1.6 : 0.85;
      const TY = v.tall ? v.Y(0.4) : 330;
      T.bg(root, `${Array.from({ length: 14 }, (_, i) => `<path d="${A.star(9 * cs)}" transform="translate(${50 + i * 85} ${v.top + (TY - v.top) * (0.3 + (i % 3) * 0.16)})" fill="#fff" opacity=".8"/>`).join('')}
        <g transform="translate(${v.tall ? 110 : 90} ${TY - (v.tall ? 330 : 140)}) scale(${cs})" class="bob">${balloons}</g><g transform="translate(${v.tall ? 1090 : 1110} ${TY - (v.tall ? 330 : 140)}) scale(${cs})" class="bob" style="animation-delay:-1s">${balloons}</g>
        <path d="M-50 ${TY - (v.tall ? 660 : 268)} Q600 ${TY - (v.tall ? 560 : 216)} 1250 ${TY - (v.tall ? 660 : 268)}" stroke="#ffd166" stroke-width="${6 * cs}" fill="none"/>
        ${Array.from({ length: 11 }, (_, i) => { const x = 50 + i * 110, y = TY - (v.tall ? 660 : 268) + (1 - Math.pow((x - 600) / 650, 2)) * (v.tall ? 50 : 26); return `<path d="M${x - 22 * cs} ${y} h${44 * cs} l${-22 * cs} ${46 * cs}Z" fill="${['#ff9ec7', '#ffd166', '#9fd2ff', '#a6eec0', '#c9a6ff'][i % 5]}"/>`; }).join('')}`, '#ffe1ef');
      const ban = K.g('', root, { transform: `translate(600 ${TY - (v.tall ? 500 : 236)})`, 'pointer-events': 'none' });
      const band = [TY + 46 * cs, TY + 46 * cs];
      const petG = K.g('', root);
      const C = T.cast(root, v, { band, s: v.tall ? 0.95 : 0.5, xs: [150, 1050], maxPets: 2, wander: false, petLayer: petG, petAt: (k) => ({ x: k ? 1110 : 90, y: TY + 70 * cs }), tap: (a) => { if (step === 'pick' && a.kind === 'girl') choose(a); else C.react(a); } });
      const tableH = v.tall ? 620 : 250;
      K.g(`<rect x="-900" y="${TY + tableH}" width="3000" height="2600" fill="#f7c8dc"/><rect x="-900" y="${TY - 6}" width="3000" height="${tableH + 6}" fill="#fff"/><path d="M-60 ${TY + tableH} ${Array.from({ length: 22 }, () => `q30 ${26 * cs} 60 0`).join(' ')}" fill="#fff"/>
        <rect x="-900" y="${TY - 6}" width="3000" height="${10 * cs}" fill="#ffd1e8"/>`, root, { 'pointer-events': 'none' });
      root.appendChild(petG);
      const cap = T.caption(root, v);
      T.back(root, v);
      let step = 'pick', bday = null;
      const kx = 600, ky = TY + (v.tall ? 520 : 225), kk = v.tall ? 2.6 : 1.15;
      /* ---------- the cake ---------- */
      const cakeG = K.g(`<ellipse cy="6" rx="150" ry="20" fill="#f4f0fa" stroke="#d9c8e8" stroke-width="3"/><rect x="-112" y="-72" width="224" height="76" rx="12" fill="#fff8f2" stroke="#e8c890" stroke-width="3"/><path d="M-112 -52 q16 22 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0" stroke="#ff8fc0" stroke-width="12" fill="none" stroke-linecap="round"/>
        <rect x="-78" y="-132" width="156" height="62" rx="12" fill="#fff8f2" stroke="#e8c890" stroke-width="3"/><path d="M-78 -116 q13 18 26 0 t26 0 t26 0 t26 0 t26 0 t26 0" stroke="#c9a6ff" stroke-width="10" fill="none" stroke-linecap="round"/>
        ${[-84, -42, 0, 42, 84].map((x) => `<circle cx="${x}" cy="-22" r="7" fill="#ffd166"/>`).join('')}<g class="cnd"></g><rect x="-150" y="-190" width="300" height="220" fill="#fff" opacity="0"/>`, root, { transform: `translate(${kx} ${ky}) scale(${kk})` });
      const cnd = cakeG.querySelector('.cnd');
      const candle = (i, N) => {
        const x = N === 1 ? 0 : -66 + (i * 132) / (N - 1);
        const g = K.g(`<rect x="-5" y="-30" width="10" height="30" rx="3" fill="${['#9fd2ff', '#ffd166', '#ff9ec7', '#a6eec0', '#c9a6ff'][i % 5]}" stroke="#fff" stroke-width="1.5"/><g class="fl"><path d="M0 -50 q9 12 0 20 q-9 -8 0 -20Z" fill="#ffb84d"/><path d="M0 -42 q4 6 0 10 q-4 -4 0 -10Z" fill="#fff3a8"/></g>`, cnd, { transform: `translate(${x.toFixed(1)} -132)` });
        return g;
      };
      /* ---------- the row of answer buttons ---------- */
      const optG = K.g('', root), workG = K.g('', root);
      const oy = v.tall ? v.bot - 200 : 715, or = v.tall ? 84 : 42;
      const opts = (list, fn) => { optG.innerHTML = ''; list.forEach((o, k) => K.button(optG, 600 + (k - (list.length - 1) / 2) * (v.tall ? 250 : 150), oy, o.art, (p, e, b) => fn(o, b), { r: or })); };
      const hat = (a) => K.g(`<path d="M-24 -208 L0 -276 L24 -208Z" fill="#ffd166" stroke="#e6a52e" stroke-width="3" stroke-linejoin="round"/><path d="M-17 -228 L14 -236 M-10 -248 L8 -252" stroke="#ff7fb2" stroke-width="5"/><circle cy="-278" r="9" fill="#ff7fb2"/>`, a.anim);
      const banner = (name) => { ban.innerHTML = `<g>${A.label('Happy Birthday' + (name ? ', ' + name + '!' : '!'), v.tall ? 62 : 36)}</g>`; };
      banner('');
      const choose = (a) => {
        bday = a; step = 'kabob'; hat(a); banner(a.name); a.happy(); a.play('a-twirl', 900); K.audio.sfx('fanfare'); K.fx.confetti(50, 600, v.top);
        C.list.forEach((q) => { if (q !== a && q.kind === 'girl') hat(q).setAttribute('opacity', 0.75); });
        cap(`It is ${a.name}'s birthday! Let us make fruit sticks for the party.`);
        K.wait(3600).then(() => kabob(0));
      };
      /* ---------- fruit patterns ---------- */
      const kabob = (round) => {
        const fr = K.shuffle(FRUIT()).slice(0, 3), unit = K.pick(round === 0 ? [[0, 1], [0, 0, 1]] : [[0, 1, 2], [0, 1, 1], [0, 0, 1, 1]]);
        const total = unit.length * 2 + 2 + (unit.length === 2 ? 2 : 0), seq = Array.from({ length: total }, (_, i) => unit[i % unit.length]);
        let fill = total - 2;
        const gap = Math.min(v.tall ? 150 : 84, 1000 / total), x0 = 600 - ((total - 1) * gap) / 2, y = v.tall ? v.bot - 480 : 620, fs = v.tall ? 1.7 : 0.95;
        const drawK = () => {
          workG.innerHTML = `<path d="M${x0 - gap} ${y} H${x0 + total * gap}" stroke="#c99a72" stroke-width="${7 * fs}" stroke-linecap="round"/>` + seq.map((f, i) => i < fill
            ? `<g transform="translate(${x0 + i * gap} ${y}) scale(${fs})">${fr[f][1]}</g>`
            : `<g transform="translate(${x0 + i * gap} ${y}) scale(${fs})"><circle r="30" fill="#fff" stroke="#c9a6ff" stroke-width="4" stroke-dasharray="9 7"/><text y="14" text-anchor="middle" font-size="40" fill="#c9a6ff">?</text></g>`).join('');
        };
        drawK();
        cap('Finish the fruit pattern. What comes next?', { keep: true });
        opts(K.shuffle([0, 1, 2]).map((k) => ({ k, art: `<g transform="scale(1.25)">${fr[k][1]}</g>` })), (o, b) => {
          if (fill >= total) return;
          if (o.k !== seq[fill]) { K.audio.sfx('boing'); K.replay(b.inner, 'shake', 500); cap(`Look at the pattern again: ${seq.slice(0, unit.length * 2).map((f) => fr[f][0]).join(', ')}.`, { keep: true }); return; }
          fill++; drawK(); K.audio.sfx('pop'); T.word(v, fr[o.k][0], x0 + (fill - 1) * gap, y - 110 * fs);
          if (fill === total) {
            C.cheer(); K.audio.sfx('chime'); optG.innerHTML = '';
            cap(K.pick(['You finished the pattern!', 'What a yummy pattern!']));
            K.wait(2200).then(() => { workG.innerHTML = ''; if (round === 0) kabob(1); else candles(); });
          }
        });
      };
      /* ---------- how many more candles? ---------- */
      const candles = () => {
        step = 'candles';
        const N = K.irand(5, 9), more = K.irand(1, 3), have = N - more, name = bday.name;
        cnd.innerHTML = '';
        for (let i = 0; i < have; i++) candle(i, N);
        cap(`${name} is turning ${N}. There are ${have} candles on the cake. How many more do we need?`, { keep: true });
        const wrong = K.shuffle([1, 2, 3, 4, 5].filter((q) => q !== more)).slice(0, 2);
        opts(K.shuffle([more, ...wrong]).map((q) => ({ q, art: `<text y="22" text-anchor="middle" font-size="64" fill="#6d4a92">${q}</text>` })), async (o, b) => {
          if (step !== 'candles') return;
          if (o.q !== more) { K.audio.sfx('boing'); K.replay(b.inner, 'shake', 500); cap(`Try counting up from ${have} to ${N}. ${name} is turning ${N}, and there are ${have} candles.`, { keep: true }); return; }
          step = 'adding'; optG.innerHTML = ''; K.audio.sfx('chime');
          cap(`Yes! ${have} plus ${more} makes ${N}.`, { keep: true });
          await K.wait(2400);
          for (let i = have; i < N; i++) { candle(i, N); K.audio.sfx('pop'); T.word(v, K.data.NUM_WORDS[i + 1] || String(i + 1), kx, ky - 250 * kk); await K.wait(950); }
          blow(N);
        });
      };
      const blow = (N) => {
        step = 'blow';
        let lit = N;
        const fls = Array.from(cnd.querySelectorAll('.fl'));
        cap('Make a wish! Tap the cake to blow out the candles, one at a time.', { keep: true });
        // one tap anywhere on the cake blows out one candle, and counts down
        K.tap(cakeG, () => {
          if (step !== 'blow' || !lit) return;
          fls[N - lit].innerHTML = '<path d="M0 -34 q6 -8 0 -16" stroke="#c9c2d6" stroke-width="2.5" fill="none"/>'; lit--; K.audio.sfx('whoosh');
          T.word(v, lit ? `${lit} left` : 'All out!', kx, ky - 250 * kk);
          if (!lit) feast();
        });
      };
      /* ---------- presents, fruit and cake ---------- */
      const feast = () => {
        step = 'feast';
        K.fx.confetti(90, 600, v.top); K.audio.sfx('fanfare'); C.cheer(); K.fx.hearts(bday.x, C.top(bday), 8);
        cap(`Happy birthday, ${bday.name}! Tap the presents, and share the fruit and cake.`);
        T.daily('party', 3, 600, ky - 200);
        const PR = T.state('playroom', { items: [] }), gifts = K.shuffle(GIFTS).slice(0, 3);
        if (!Array.isArray(PR.items)) PR.items = [];
        gifts.forEach(([id, word, icon], k) => {
          const x = v.tall ? 190 + k * 410 : 130 + k * 470 + (k === 1 ? 240 : 0), y = v.tall ? v.bot - 470 : 620, c = ['#ff9ec7', '#9fd2ff', '#ffd166'][k];
          const g = K.g(`<g class="in"><rect x="-46" y="-40" width="92" height="80" rx="8" fill="${c}" stroke="${K.shade(c, -0.25)}" stroke-width="4"/><rect x="-8" y="-40" width="16" height="80" fill="#fff"/><rect x="-52" y="-52" width="104" height="20" rx="6" fill="${K.shade(c, -0.12)}"/><path d="M0 -52 q-26 -30 -30 -6 q10 10 30 6 q26 -30 30 -6 q-10 10 -30 6Z" fill="#fff"/></g>`, workG, { transform: `translate(${x} ${y}) scale(${cs})`, class: 'btn' });
          K.tap(g, () => {
            if (g._open) { K.replay(g.firstChild, 'pop', 400); T.word(v, word, x, y - 120 * cs); return; }
            g._open = true; K.audio.sfx('sparkle'); K.fx.sparkle(x, y - 40, { n: 16, spread: 100 });
            g.firstChild.innerHTML = `<circle r="56" fill="#fff" stroke="${c}" stroke-width="5"/><g transform="scale(.85)">${icon}</g>`; K.replay(g.firstChild, 'pop', 500);
            const add = !PR.items.some((r) => r.t === id) && PR.items.length < 30;
            if (add) { PR.items.push({ t: id, x: K.irand(200, 1000), y: K.irand(600, 720) }); K.save.write(); }
            T.word(v, word, x, y - 120 * cs); K.wait(1500).then(() => cap(add ? `A ${word}! It is in the playroom now.` : `A ${word}!`));
          });
        });
        let fi = 0;
        const fr = FRUIT(), slice = `<path d="M-30 20 L30 20 L24 -16 H-24Z" fill="#fff8f2" stroke="#e8c890" stroke-width="3"/><path d="M-26 -16 H26 L24 -2 H-24Z" fill="#ff8fc0"/><circle cy="-22" r="7" fill="#ff4d79"/>`;
        opts([{ w: 'fruit', art: `<g transform="translate(-12 6)">${fr[0][1]}</g><g transform="translate(14 -6)">${fr[2][1]}</g>` }, { w: 'cake', art: slice }], async (o) => {
          const f = o.w === 'cake' ? ['cake', slice] : fr[fi++ % fr.length];
          T.word(v, f[0], kx, ky - 250 * kk);
          for (const a of C.list) { T.toss(f[1], kx, ky - 100 * kk, a.x, a.y - (a.kind === 'girl' ? 150 : 60) * a.s, cs * 0.7); await K.wait(130); }
          await K.wait(500); K.audio.sfx('munch'); C.cheer();
        });
        K.wait(400).then(() => T.btn(root, v, v.tall ? 1090 : 1110, v.tall ? v.top + 70 : 150, I.again, '', () => K.go('party'), { r: v.tall ? 62 : 38 }));
      };
      cap('Whose birthday is it today? Tap a princess!', { keep: true });
      K.hintOnce('party', 'It is a birthday party! Tap the princess who is having a birthday.', 300);
    },
  };
})();
