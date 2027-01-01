/* Cruise ship: everyone sails on a ship she can drag anywhere on the sea, honk the horn, and jump in.
   Under the sea: swim around and meet sea animals (octopus, squid, stingray and more) with real facts. */
(function () {
  const A = K.art, I = A.icons, T = K.town;
  const eye = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3a2a44"/><circle cx="${x + r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.38}" fill="#fff"/>`;

  /* sea animals: drawn facing right, centred */
  const SEA = [
    { id: 'octopus', word: 'octopus', s: 1, art: `${[-42, -30, -18, -6, 6, 18, 30, 42].map((x, i) => `<path d="M${x * 0.6} 8 q${x * 0.5} 26 ${x} 34 q${i % 2 ? 10 : -10} 8 ${i % 2 ? 4 : -4} 18" stroke="#b58ae8" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}<ellipse cy="-22" rx="44" ry="40" fill="#c9a6ff" stroke="#9a7fe0" stroke-width="3"/>${eye(-14, -14, 7)}${eye(14, -14, 7)}<path d="M-8 2 Q0 9 8 2" stroke="#6d4a92" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      facts: ['An octopus has three hearts and blue blood.', 'An octopus has eight arms, and it can taste with its suckers.', 'An octopus has no bones, so it can squeeze through tiny cracks.'] },
    { id: 'squid', word: 'squid', s: 1, art: `${[-14, -7, 0, 7, 14].map((y) => `<path d="M-30 ${y} q-26 ${y * 0.4} -46 ${y * 1.5}" stroke="#ff9a8a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}<path d="M-32 -6 q-40 -10 -70 -2 M-32 6 q-40 10 -70 6" stroke="#ff8a7a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-34 -20 Q10 -30 62 0 Q10 30 -34 20Z" fill="#ffb3a6" stroke="#e8806e" stroke-width="3" stroke-linejoin="round"/><path d="M30 -16 L72 -26 L60 0 L72 26 L30 16Z" fill="#ff9a8a" stroke="#e8806e" stroke-width="3" stroke-linejoin="round"/>${eye(-16, -6, 7)}`,
      facts: ['A squid squirts dark ink to hide, and then zooms away.', 'A squid has eight arms and two longer tentacles. Eight plus two makes ten!', 'The giant squid has eyes as big as dinner plates.'] },
    { id: 'stingray', word: 'stingray', s: 1.1, art: `<path d="M-40 0 q-40 6 -74 -4" stroke="#6f86b0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 0 Q20 -18 0 -52 Q-16 -18 -46 0 Q-16 18 0 52 Q20 18 52 0Z" fill="#9fb4d8" stroke="#6f86b0" stroke-width="3" stroke-linejoin="round"/>${[[-6, -20], [8, 14], [-18, 6], [14, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#dfe8f7"/>`).join('')}${eye(30, -8, 4)}${eye(30, 8, 4)}`,
      facts: ['A stingray is a cousin of sharks. Its skeleton is bendy cartilage, like your ears.', 'Stingrays hide by burying themselves in the sand.', 'A stingray has its mouth on the bottom of its body.'] },
    { id: 'jellyfish', word: 'jellyfish', s: 1, art: `${[-26, -13, 0, 13, 26].map((x, i) => `<path d="M${x} 0 q${i % 2 ? 8 : -8} 18 0 36 q${i % 2 ? -8 : 8} 16 0 30" stroke="#ffb3e0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')}<path d="M-42 2 Q-44 -46 0 -48 Q44 -46 42 2 Q28 12 14 2 Q0 12 -14 2 Q-28 12 -42 2Z" fill="#ffc9ec" stroke="#f08ac8" stroke-width="3" opacity=".9"/>${eye(-12, -18, 5)}${eye(12, -18, 5)}`,
      facts: ['A jellyfish has no brain, no heart, and no bones.', 'Jellyfish were in the ocean before the dinosaurs.', 'A jellyfish is mostly water. About ninety five percent!'] },
    { id: 'turtle', word: 'sea turtle', s: 1.1, art: `<path d="M-10 -22 L-34 -46 L-2 -34Z M-14 22 L-40 40 L-4 32Z M26 20 L44 40 L14 30Z" fill="#8fd88f" stroke="#5fae6a" stroke-width="3" stroke-linejoin="round"/><path d="M38 -8 Q66 -16 70 0 Q66 14 38 8Z" fill="#a6e6a0" stroke="#5fae6a" stroke-width="3"/><ellipse rx="46" ry="32" fill="#6cc07a" stroke="#4a9a5a" stroke-width="3"/><path d="M-20 -10 L0 -20 L20 -10 L20 10 L0 20 L-20 10Z M-20 -10 L-40 -4 M20 -10 L38 -14 M-20 10 L-38 14 M20 10 L38 16 M0 -20 V-32 M0 20 V32" stroke="#4a9a5a" stroke-width="3" fill="none"/>${eye(58, -3, 4)}`,
      facts: ['Sea turtles come back to the beach where they hatched to lay their own eggs.', 'A sea turtle cannot pull its head inside its shell.', 'Sea turtles can live for fifty years or more.'] },
    { id: 'puffer', word: 'pufferfish', s: 0.9, art: `${Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return `<path d="M${(Math.cos(a) * 36).toFixed(1)} ${(Math.sin(a) * 36).toFixed(1)} L${(Math.cos(a) * 50).toFixed(1)} ${(Math.sin(a) * 50).toFixed(1)}" stroke="#e6b84a" stroke-width="4" stroke-linecap="round"/>`; }).join('')}<path d="M-34 0 L-56 -14 L-56 14Z" fill="#ffd98a" stroke="#e6b84a" stroke-width="3"/><circle r="38" fill="#ffe27f" stroke="#e6b84a" stroke-width="3"/><path d="M-30 14 Q0 34 30 14 Q0 40 -30 14Z" fill="#fff6d0"/>${eye(14, -10, 7)}<path d="M26 6 q6 4 0 8" stroke="#b07a3a" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      facts: ['A pufferfish gulps water to puff up into a spiky ball.', 'A pufferfish has four strong teeth that never stop growing.'] },
    { id: 'seahorse', word: 'seahorse', s: 1, art: `<path d="M8 -52 Q32 -50 28 -30 Q24 -18 12 -18 Q30 -2 18 18 Q8 32 18 44 Q24 54 12 56 Q-6 54 -4 36 Q-2 18 -8 6 Q-20 -18 -6 -42Z" fill="#ffd166" stroke="#e6a52e" stroke-width="3" stroke-linejoin="round"/><path d="M26 -38 L46 -36" stroke="#ffd166" stroke-width="10" stroke-linecap="round"/><path d="M-8 -6 L-24 0 L-10 10Z" fill="#ffb84d" stroke="#e6a52e" stroke-width="2"/><path d="M-2 -50 l-6 -10 M6 -54 l0 -12 M14 -52 l6 -10" stroke="#e6a52e" stroke-width="3" stroke-linecap="round"/>${eye(14, -38, 5)}`,
      facts: ['Seahorse dads carry the babies in a pouch.', 'A seahorse holds on to sea grass with its tail, so it does not float away.', 'Seahorses are fish, even though they swim standing up.'] },
    { id: 'whale', word: 'blue whale', s: 2.2, art: `<path d="M-70 -4 L-98 -26 L-90 0 L-98 22Z" fill="#6fa4d8" stroke="#4a7fb8" stroke-width="3" stroke-linejoin="round"/><path d="M-74 0 Q-30 -40 40 -30 Q78 -22 80 4 Q60 26 0 26 Q-40 24 -74 0Z" fill="#8fc0ee" stroke="#4a7fb8" stroke-width="3"/><path d="M-20 22 Q30 30 78 8 Q60 26 0 26Z" fill="#dff0ff"/><path d="M10 18 L-6 38 L24 24Z" fill="#6fa4d8" stroke="#4a7fb8" stroke-width="2"/>${eye(52, -6, 4)}<path d="M40 -32 q-6 -14 -14 -16 M40 -32 q6 -14 14 -16" stroke="#dff0ff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      facts: ['The blue whale is the biggest animal ever. Its heart is as big as a small car.', 'Whales are mammals, like us. They breathe air through a blowhole.', 'A blue whale eats tiny shrimp called krill. Tons of them every day!'] },
  ];

  T.SEA = SEA;
  const ship = (looks, pets) => `<ellipse cx="0" cy="34" rx="270" ry="16" fill="#3f8fd0" opacity=".35"/>
    <rect x="40" y="-262" width="54" height="80" fill="#ff8fc0" stroke="#e0609a" stroke-width="4"/><rect x="40" y="-246" width="54" height="16" fill="#fff"/>
    <g class="bob"><circle cx="70" cy="-292" r="16" fill="#fff" opacity=".85"/><circle cx="94" cy="-322" r="22" fill="#fff" opacity=".7"/></g>
    <path d="M-214 -60 V-300" stroke="#9a7fe0" stroke-width="6"/><path d="M-214 -300 L-150 -280 L-214 -260Z" fill="#ffd166" stroke="#e6a52e" stroke-width="3"/>
    <rect x="-170" y="-184" width="340" height="128" rx="14" fill="#fff8fd" stroke="#e0b8d6" stroke-width="4"/>
    ${[-120, -60, 0, 60, 120].map((x) => `<circle cx="${x}" cy="-140" r="17" fill="#9fd2ff" stroke="#7fa8e0" stroke-width="4"/>`).join('')}
    ${looks.map((l, i) => `<g class="rider" data-x="${(i - (looks.length - 1) / 2) * 66}" transform="translate(${(i - (looks.length - 1) / 2) * 66} -78) scale(.43)">${A.princessHead(l)}</g>`).join('')}
    ${pets.map((p, i) => `<g transform="translate(${-250 + i * 500} -52) scale(${i ? -0.42 : 0.42} .42)">${A.pet(p.type, p.color)}</g>`).join('')}
    <path d="M-280 -56 H280 L236 30 H-244Z" fill="#fff" stroke="#c9b8de" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-268 -34 H268 L258 -14 H-258Z" fill="#ff8fc0"/><path d="M-280 -56 H280" stroke="#9a7fe0" stroke-width="7" stroke-linecap="round"/>
    <path d="${A.heart(1.5)}" transform="translate(-200 6)" fill="#ff8fc0"/>`;
  const dolphin = `<path d="M-56 4 L-80 -12 L-74 6 L-80 22Z" fill="#8fa8c8"/><path d="M-60 6 Q-20 -34 40 -14 Q58 -8 70 2 Q50 8 38 10 Q0 26 -60 6Z" fill="#a9c0dc" stroke="#7f98b8" stroke-width="3"/><path d="M-6 -22 L8 -44 L18 -18Z" fill="#8fa8c8"/>${eye(40, -6, 4)}`;

  K.scenes.cruise = {
    enter(root) {
      const v = T.view(), S = K.save.data, cs = v.tall ? 1.5 : 0.78;
      const SY = v.tall ? v.Y(0.42) : 400, maxY = v.tall ? v.bot - 430 : 640;
      T.bg(root, `<rect x="-900" y="${SY}" width="3000" height="2600" fill="#6cb6ff"/><rect x="-900" y="${SY + (maxY - SY) * 0.5}" width="3000" height="2600" fill="#5aa7f0"/>
        ${[[180, 0.1], [760, 0.04], [1000, 0.2]].map(([x, f]) => `<g class="drift" style="animation-duration:90s"><g transform="translate(${x} ${v.top + (SY - v.top) * (f + 0.15)})">${A.cloud(v.tall ? 1 : 0.6)}</g></g>`).join('')}`);
      const sun = K.g(A.sun(), root, { transform: `translate(980 ${v.top + (SY - v.top) * 0.36}) scale(${v.tall ? 1.3 : 0.75})` });
      K.tap(sun, () => { T.word(v, 'sun', 980, v.top + (SY - v.top) * 0.36 + 150 * cs); K.audio.sfx('chime'); });
      // island and lighthouse on the horizon
      const isle = K.g(`<ellipse cx="0" cy="0" rx="150" ry="34" fill="#ffe6a8" stroke="#e6c46a" stroke-width="4"/><path d="M-30 -6 Q-20 -90 -44 -150" stroke="#b07a4a" stroke-width="14" fill="none" stroke-linecap="round"/>${[[-90, -40], [-70, -78], [-20, -80], [0, -40], [-60, -20]].map(([x, y]) => `<path d="M-44 -150 Q${(x - 44) / 2 - 30} ${y - 150} ${x - 44} ${y - 110}" stroke="#5fb86f" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}`, root, { transform: `translate(170 ${SY + 6}) scale(${cs * 0.8})` });
      K.tap(isle, () => { T.word(v, 'island', 220, SY - 190 * cs); K.audio.sfx('pop'); });
      const lh = K.g(`<path d="M-26 0 L-16 -150 H16 L26 0Z" fill="#fff" stroke="#c9b8de" stroke-width="4"/><path d="M-22 -50 H22 L20 -86 H-20Z" fill="#ff7fb2"/><rect x="-22" y="-186" width="44" height="38" fill="#fff6b0" stroke="#e6b84a" stroke-width="4"/><path d="M-30 -186 L0 -214 L30 -186Z" fill="#ff7fb2" stroke="#e0609a" stroke-width="3"/><ellipse cx="0" cy="2" rx="60" ry="14" fill="#b8b0c8"/>`, root, { transform: `translate(1060 ${SY + 4}) scale(${cs * 0.8})` });
      K.tap(lh, () => { T.word(v, 'lighthouse', 980, SY - 220 * cs); K.audio.sfx('chime'); });
      const waves = K.g([0, 1, 2, 3].map((k) => `<path d="M-300 ${SY + 30 + k * (maxY - SY) * 0.3} ${Array.from({ length: 16 }, () => 'q30 -14 60 0 t60 0').join(' ')}" stroke="#fff" stroke-width="5" fill="none" opacity="${0.5 - k * 0.08}" stroke-linecap="round"/>`).join(''), root, { 'pointer-events': 'none' });
      const water = K.el('rect', { x: -900, y: SY + 10, width: 3000, height: 2600, fill: '#fff', opacity: 0 }, root);
      const cap = T.caption(root, v);
      T.back(root, v);

      /* ---------- the ship ---------- */
      const pets = K.pets.list().slice(0, 2);
      const sh = { x: 600, y: SY + (maxY - SY) * 0.45 };
      const shipG = K.g(`<g class="in">${ship(S.looks, pets)}</g>`, root);
      const sScale = () => cs * (0.72 + 0.4 * ((sh.y - SY) / (maxY - SY)));
      const placeShip = () => K.place(shipG, sh.x, sh.y, sScale());
      let wt = 0, swam = false;
      K.every((dt) => { wt += dt; waves.setAttribute('transform', `translate(${(Math.sin(wt * 0.6) * 40).toFixed(1)} 0)`); if (!shipG._drag) K.place(shipG, sh.x, sh.y + Math.sin(wt * 1.8) * 5, sScale(), Math.sin(wt * 1.1) * 1.2); });
      K.drag(shipG, {
        move: (p, dx, dy, moved) => { if (!moved) return; shipG._drag = true; sh.x = K.clamp(sh.x + dx, 120, 1080); sh.y = K.clamp(sh.y + dy, SY + 20, maxY); placeShip(); if (Math.random() < 0.2) K.fx.drops(sh.x - 240 * sScale(), sh.y, 2, '#dff0ff'); },
        end: () => { shipG._drag = false; K.audio.sfx('splash'); },
        tap: () => { K.audio.sfx('honk'); K.replay(shipG.firstChild, 'pop', 500); T.word(v, 'ship', sh.x, sh.y - 360 * sScale()); },
      });
      K.tap(water, (p) => {
        K.fx.ripple(p.x, p.y); K.audio.sfx('splash');
        const dir = p.x < 600 ? 1 : -1, d = K.g(`<g transform="scale(${dir} 1)">${dolphin}</g>`, root, { 'pointer-events': 'none' });
        K.tween(1100, (t) => K.place(d, p.x + dir * (t - 0.5) * 260 * cs, p.y - Math.sin(t * Math.PI) * 190 * cs, cs * 0.9, (t - 0.5) * 110 * dir), 'linear').then(() => { d.remove(); K.fx.drops(p.x + dir * 130 * cs, p.y, 8, '#dff0ff'); });
        T.word(v, 'dolphin', p.x, p.y - 260 * cs);
      });

      /* ---------- buttons ---------- */
      const by = v.tall ? v.bot - 180 : 735;
      T.btn(root, v, v.tall ? 400 : 500, by, `<path d="M-30 14 q10 -10 20 0 t20 0 t20 0" stroke="#5aa7f0" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-8 -30 Q14 -26 10 0" stroke="#ff7fb2" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-32" r="9" fill="#fde2d1" stroke="#e8b89a" stroke-width="2"/>`, v.tall ? 'jump in!' : '', async () => {
        if (swam) return; swam = true;
        K.voice.say('Everybody jump in! One, two, three!');
        const riders = Array.from(shipG.querySelectorAll('.rider')), sc = sScale();
        for (let i = 0; i < riders.length; i++) {
          const r = riders[i], x0 = +r.dataset.x, dir = i % 2 ? 1 : -1;
          K.audio.sfx('boing');
          K.tween(650, (t) => r.setAttribute('transform', `translate(${(x0 + dir * t * 170).toFixed(1)} ${(-78 - Math.sin(t * Math.PI) * 190 + t * 150).toFixed(1)}) scale(.43) rotate(${(t * 200 * dir).toFixed(0)})`), 'linear')
            .then(() => { r.setAttribute('display', 'none'); K.fx.drops(sh.x + (x0 + dir * 170) * sc, sh.y + 40 * sc, 10, '#dff0ff'); K.audio.sfx('splash'); });
          await K.wait(260);
        }
        await K.wait(900);
        K.go('sea');
      }, { fill: 'url(#gBtnMint)' });
      T.btn(root, v, v.tall ? 800 : 700, by, `<path d="M-26 -12 H-6 L18 -30 V30 L-6 12 H-26Z" fill="#ffd166" stroke="#e6a52e" stroke-width="4" stroke-linejoin="round"/><path d="M28 -14 Q38 0 28 14" stroke="#e6a52e" stroke-width="5" fill="none" stroke-linecap="round"/>`, v.tall ? 'horn' : '', () => { K.audio.sfx('honk'); K.replay(shipG.firstChild, 'pop', 500); });
      placeShip();
      K.hintOnce('cruise', 'Welcome aboard! Drag the ship anywhere on the sea. Tap the water to see a dolphin. Tap jump in to swim!');
      if (!T.state('sea', { found: {} }).told) { T.state('sea').told = true; K.wait(5000).then(() => cap('A ship floats because it pushes away a lot of water. The water pushes back up!')); }
    },
  };

  K.scenes.sea = {
    enter(root) {
      const v = T.view(), S = K.save.data, cs = v.tall ? 1.5 : 0.8, SE = T.state('sea', { found: {} });
      SE.found = SE.found || {};
      const floor = v.tall ? v.bot - 300 : 690;
      T.bg(root, `<defs><linearGradient id="gDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc3f7"/><stop offset="1" stop-color="#2a5fb0"/></linearGradient></defs>
        <rect x="-900" y="${v.top - 300}" width="3000" height="${v.bot - v.top + 600}" fill="url(#gDeep)"/>
        ${[200, 520, 860].map((x, i) => `<path d="M${x} ${v.top - 100} L${x + 160} ${v.top - 100} L${x - 40 + i * 30} ${floor}Z" fill="#fff" opacity=".07"/>`).join('')}
        <path d="M-900 ${floor} Q300 ${floor - 50} 600 ${floor - 10} T2100 ${floor} V${v.bot + 400} H-900Z" fill="#ffe6a8"/>
        ${[[90, '#ff9ec7'], [330, '#ffb38a'], [930, '#c9a6ff'], [1120, '#ff9ec7']].map(([x, c]) => `<g transform="translate(${x} ${floor + 10}) scale(${cs})"><path d="M0 0 V-60 M0 -30 q-26 -10 -30 -44 M0 -40 q26 -10 30 -50 M0 -60 q-6 -30 -14 -40 M0 -60 q10 -24 18 -30" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/></g>`).join('')}
        ${[210, 470, 720, 1010].map((x, i) => `<g transform="translate(${x} ${floor + 16}) scale(${cs})"><g class="sway" style="animation-delay:-${i * 0.7}s"><path d="M0 0 q-16 -40 0 -80 q16 -40 0 -80" stroke="#5fb86f" stroke-width="12" fill="none" stroke-linecap="round"/></g></g>`).join('')}`, '#2a5fb0');
      const seaG = K.g('', root);
      const cap = T.caption(root, v);
      T.btn(root, v, v.tall ? 110 : 62, v.tall ? v.top + 70 : 150, `<path d="M0 -24 L22 6 H8 V26 H-8 V6 H-22Z" fill="#fff" stroke="#9a7fe0" stroke-width="4" stroke-linejoin="round"/>`, '', () => K.go('cruise'), { r: v.tall ? 62 : 38, fill: 'url(#gBtnLilac)' });

      /* ---------- swimmers ---------- */
      const M = Array.isArray(S.mermaids) ? S.mermaids : [];
      const C = T.cast(root, v, {
        band: [v.top + (v.tall ? 520 : 330), floor - 30], pets: false, s: v.tall ? 0.95 : 0.5,
        art: (i, look) => A.mermaid(Object.assign({}, look, M[i] ? { hair: M[i].hair, style: M[i].style } : {}), M[i] || { tail: i % 8, fin: i % 3 }),
      });
      K.every((dt) => { if (Math.random() < dt * 1.5) { const a = K.pick(C.list); K.fx.bubbles(a.x, a.y - 220 * a.s, 2, 20); } });

      /* ---------- sea animals ---------- */
      const count = () => SEA.filter((c) => SE.found[c.id]).length;
      const bookG = K.g('', root);
      const drawBook = () => {
        bookG.innerHTML = '';
        T.btn(bookG, v, 600, v.tall ? v.bot - 170 : 748, `<g transform="scale(.85)">${I.book}</g><text y="14" text-anchor="middle" font-size="34" fill="#6d4a92" stroke="#fff" stroke-width="6" paint-order="stroke">${count()}</text>`, v.tall ? 'sea book' : '', () => {
          const left = SEA.filter((c) => !SE.found[c.id]).map((c) => c.word);
          cap(left.length ? `You found ${count()} of ${SEA.length} sea animals. Still to find: ${left.join(', ')}.` : 'You found all eight sea animals!');
        }, { r: v.tall ? 78 : 38, fill: 'url(#gBtnGold)' });
      };
      drawBook();
      const lanes = v.tall ? 6 : 4, yTop = v.top + (v.tall ? 330 : 250), yBot = floor - 120 * cs;
      K.shuffle(SEA).forEach((c, k) => {
        const g = K.g(`<g class="in">${c.art}</g><circle r="70" fill="#fff" opacity="0"/>`, seaG);
        const o = { x: K.rand(100, 1100), y: K.lerp(yTop, yBot, ((k % lanes) + 0.5) / lanes) + K.rand(-30, 30), dir: k % 2 ? 1 : -1, sp: K.rand(40, 90) * (v.tall ? 1.4 : 1), ph: K.rand(0, 6), n: 0, stop: 0 };
        if (c.id === 'whale') { o.y = yTop + 20; o.sp *= 0.6; }
        K.every((dt) => {
          o.ph += dt;
          if (o.stop > 0) o.stop -= dt; else o.x += o.dir * o.sp * dt;
          const m = 200 * cs * c.s;
          if (o.x > 1200 + m) o.x = -m; if (o.x < -m) o.x = 1200 + m;
          const sc = cs * c.s;
          g.setAttribute('transform', `translate(${o.x.toFixed(1)} ${(o.y + Math.sin(o.ph * 1.3) * 16 * cs).toFixed(1)}) scale(${(o.dir * sc).toFixed(3)} ${sc.toFixed(3)})`);
        });
        K.tap(g, () => {
          o.stop = 3.5; K.audio.sfx('bubble'); K.replay(g.firstChild, 'pop', 500);
          K.fx.bubbles(o.x, o.y - 40, 6, 40);
          T.word(v, c.word, o.x, o.y - 130 * cs * c.s);
          const first = !SE.found[c.id]; SE.found[c.id] = true; K.save.write(); if (first) drawBook();
          T.daily('sea-' + c.id, 1, K.clamp(o.x, 100, 1100), o.y);
          const fact = c.facts[o.n++ % c.facts.length];
          K.wait(1300).then(() => cap(fact));
          const near = C.near(o.x, o.y); if (near) { near.happy(); near.faceTo(o.x); }
          if (first && count() === SEA.length) K.wait(5200).then(() => { K.audio.sfx('fanfare'); cap('You found all eight sea animals! You are a real ocean explorer.'); K.fx.stars(2, 600, v.M); });
        });
      });
      K.hintOnce('sea', 'Splash! The princesses put on their swim tails. Tap a sea animal to learn about it. Drag a princess to swim.');
    },
  };
})();
