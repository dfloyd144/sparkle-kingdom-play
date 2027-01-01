/* Sparkle Park: a theme park with our own friendly characters to meet (wave, hug, autograph, and a real fact each time),
   a ferris wheel and a carousel that the princesses ride, and fireworks. Everyone comes, pets too. */
(function () {
  const A = K.art, I = A.icons, T = K.town;
  const PT = () => A.PET_TYPES;

  const CHARS = [
    { id: 'frost', name: 'Princess Frost', hi: 'Hello! I am Princess Frost. I love snow!', look: { skin: '#fde9e0', hair: 7, style: 1, dress: 2, color: 6, crown: 2 },
      facts: ['Every snowflake has six sides. That shape is called a hexagon.', 'Water freezes into ice at 32 degrees.', 'Ice floats because it is lighter than water. That is why icebergs float.'] },
    { id: 'bamboo', name: 'Bamboo', hi: 'Hi hi! I am Bamboo the panda!', pet: 'panda',
      facts: ['Giant pandas eat bamboo for about twelve hours every day.', 'A newborn panda is pink, and as small as a stick of butter.', 'Pandas have a special wrist bone that works like a thumb, to hold bamboo.'] },
    { id: 'twinkle', name: 'Fairy Twinkle', hi: 'Hello! I am Fairy Twinkle. I know all about light!', look: { skin: '#c78a61', hair: 6, style: 4, dress: 4, color: 1, crown: 1 },
      facts: ['Fireflies make their own light. That is called bioluminescence.', 'A rainbow shows up when sunlight shines through raindrops.', 'Light is the fastest thing there is. Sunlight takes eight minutes to reach us.'] },
    { id: 'finn', name: 'Captain Finn', hi: 'Ahoy! I am Captain Finn the penguin!', pet: 'penguin',
      facts: ['Penguins are birds, but they cannot fly. They fly through the water instead!', 'Emperor penguin dads keep the egg warm on top of their feet.', 'Penguins live in the south of the world. Polar bears live in the north. They never meet.'] },
    { id: 'marina', name: 'Marina', hi: 'Hello! I am Marina the mermaid!', mer: { tail: 3, fin: 1 }, look: { skin: '#f2c6a2', hair: 5, style: 0, dress: 0, color: 0, crown: 5 },
      facts: ['The ocean covers most of our planet. About seventy percent!', 'The blue whale is the biggest animal that ever lived. Even bigger than the dinosaurs.', 'Coral looks like a rock, but it is made of tiny living animals.'] },
  ];

  K.scenes.park = {
    enter(root) {
      const v = T.view(), S = K.save.data, P = T.state('park', { sigs: {}, n: {} });
      P.sigs = P.sigs || {}; P.n = P.n || {};
      const HZ = v.tall ? v.Y(0.36) : 420, cs = v.tall ? 1.7 : 1;
      T.bg(root, `${A.hills(HZ - 6)}${A.groundRect(HZ, '#ffe9f4')}<rect x="-900" y="${HZ}" width="3000" height="14" fill="#ffd1e8"/>
        <g transform="translate(600 ${HZ + 4}) scale(${v.tall ? 1.05 : 0.62}) translate(-600 -470)">${A.castle()}</g>
        ${[[70, 0], [1130, 1]].map(([x, k]) => `<g transform="translate(${x} ${HZ + 10})">${A.tree(k, cs * 0.75)}</g>`).join('')}`);
      const rideG = K.g('', root), charG = K.g('', root);
      const cap = T.caption(root, v);
      T.back(root, v);

      /* ---------- everyone ---------- */
      const band = v.tall ? [v.Y(0.77), v.Y(0.87)] : [700, 735];
      const C = T.cast(root, v, { band, s: v.tall ? 1.1 : 0.52, dragTop: v.tall ? v.Y(0.68) : 690 });

      /* ---------- rides ---------- */
      const headArt = (a) => `<g transform="scale(.5)">${A.princessHead(a.look)}</g>`;
      const rides = [];
      const startRide = (R) => {
        if (R.on) return;
        const riders = C.free('girl').sort((a, b) => K.dist(a.x, a.y, R.x, band[0]) - K.dist(b.x, b.y, R.x, band[0])).slice(0, R.n);
        if (!riders.length) return;
        R.on = true; K.audio.sfx('tinkle'); K.voice.say(R.say);
        riders.forEach((a, k) => { a.busy = true; a.stop(); a.root.style.display = 'none'; R.heads[k].innerHTML = headArt(a); });
        K.wait(7000).then(() => {
          R.on = false;
          riders.forEach((a, k) => { R.heads[k].innerHTML = ''; a.root.style.display = ''; a.busy = false; a.happy(); a.play('a-hop', 450); });
          K.audio.sfx('giggle'); T.word(v, 'Wheee!', R.x, band[0] - 300 * C.s);
        });
      };
      // ferris wheel
      {
        const R = { n: 4, x: v.tall ? 250 : 190, say: 'Up, up, up on the ferris wheel!', heads: [] }, rad = v.tall ? 210 : 118, cy = HZ - rad - (v.tall ? 60 : 34);
        const g = K.g(`<path d="M${R.x} ${cy} L${R.x - rad * 0.55} ${HZ + 20} M${R.x} ${cy} L${R.x + rad * 0.55} ${HZ + 20}" stroke="#9a7fe0" stroke-width="${10 * cs}" stroke-linecap="round"/>
          <circle cx="${R.x}" cy="${cy}" r="${rad}" fill="none" stroke="#c9a6ff" stroke-width="${7 * cs}"/><circle cx="${R.x}" cy="${cy}" r="${rad * 0.72}" fill="none" stroke="#e3d0ff" stroke-width="${4 * cs}"/>`, rideG);
        const spokes = K.g([0, 30, 60, 90, 120, 150].map((a) => `<path d="M${-rad} 0 H${rad}" stroke="#c9a6ff" stroke-width="${4 * cs}" transform="rotate(${a})"/>`).join('') + `<circle r="${16 * cs}" fill="#ff8fc0" stroke="#fff" stroke-width="4"/>`, g);
        const cars = [0, 1, 2, 3, 4, 5].map((k) => {
          const c = K.g('', g), head = K.g('', c, { transform: 'translate(0 -4)' });
          K.g(`<path d="M-26 0 H26 L20 30 H-20Z" fill="${['#ff9ec7', '#ffd166', '#9fd2ff', '#a6eec0', '#ffb38a', '#c9a6ff'][k]}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M0 0 V-34" stroke="#9a7fe0" stroke-width="3"/>`, c);
          if (k < R.n) R.heads.push(head);
          return c;
        });
        let th = 0;
        K.every((dt) => {
          th += dt * (R.on ? 0.95 : 0.16);
          spokes.setAttribute('transform', `translate(${R.x} ${cy}) rotate(${((th * 180) / Math.PI).toFixed(1)})`);
          cars.forEach((c, k) => { const a = th + (k * Math.PI) / 3; K.place(c, R.x + Math.cos(a) * rad, cy + Math.sin(a) * rad + 34 * cs * 0.5, cs * 0.85); });
        });
        K.tap(g, () => startRide(R));
        rides.push(R);
      }
      // carousel
      {
        const R = { n: 3, x: v.tall ? 930 : 1000, say: 'Round and round on the carousel!', heads: [] }, w = v.tall ? 200 : 110, base = HZ + (v.tall ? 40 : 22), hgt = v.tall ? 330 : 190;
        const g = K.g('', rideG), backG = K.g('', g);
        K.g(`<rect x="${R.x - 8 * cs}" y="${base - hgt}" width="${16 * cs}" height="${hgt}" fill="#ffd166" stroke="#e6a52e" stroke-width="3"/>`, g);
        const frontG = K.g('', g);
        K.g(`<ellipse cx="${R.x}" cy="${base}" rx="${w * 1.25}" ry="${22 * cs}" fill="#ffd1e8" stroke="#e0609a" stroke-width="4"/>
          <path d="M${R.x - w * 1.3} ${base - hgt} L${R.x} ${base - hgt - 90 * cs} L${R.x + w * 1.3} ${base - hgt}Z" fill="#ff8fc0" stroke="#e0609a" stroke-width="4" stroke-linejoin="round"/>
          ${[-0.78, -0.26, 0.26, 0.78].map((f, i) => `<path d="M${R.x + (f - 0.26) * w * 1.3} ${base - hgt} L${R.x} ${base - hgt - 90 * cs} L${R.x + (f + 0.26) * w * 1.3} ${base - hgt}Z" fill="${i % 2 ? '#fff' : '#ffd1e8'}" opacity=".85"/>`).join('')}
          <circle cx="${R.x}" cy="${base - hgt - 96 * cs}" r="${12 * cs}" fill="#ffd166" stroke="#e6a52e" stroke-width="3"/>`, g);
        const kinds = ['pony', 'zebra', 'lion', 'flamingo', 'turtle'].filter((k) => PT()[k]);
        const seats = kinds.map((kind, k) => {
          const c = K.g(`<path d="M0 -150 V10" stroke="#ffd166" stroke-width="5"/><g transform="scale(.85)">${A.pet(kind, PT()[kind].colors[k % 4])}</g>`, backG), head = K.g('', c, { transform: 'translate(-6 -112)' });
          if (k < R.n) R.heads.push(head);
          return { c, front: false };
        });
        let ph = 0;
        K.every((dt) => {
          ph += dt * (R.on ? 2.2 : 0.35);
          seats.forEach((s, k) => {
            const a = ph + (k * Math.PI * 2) / seats.length, front = Math.cos(a) > 0;
            if (front !== s.front) { s.front = front; (front ? frontG : backG).appendChild(s.c); }
            K.place(s.c, R.x + Math.sin(a) * w, base - 14 * cs + Math.sin(a * 2 + k) * 8 * cs - (front ? 0 : 18 * cs), cs * (0.62 + 0.14 * Math.cos(a)));
          });
        });
        K.tap(g, () => startRide(R));
        rides.push(R);
      }

      /* ---------- characters to meet ---------- */
      const cy = v.tall ? v.Y(0.55) : 530, sc = v.tall ? 1.3 : 0.74;
      let meeting = false;
      const bookG = K.g('', root);
      const count = () => CHARS.filter((c) => P.sigs[c.id]).length;
      const drawBook = () => {
        bookG.innerHTML = '';
        T.btn(bookG, v, v.tall ? 400 : 66, v.tall ? v.bot - 170 : 640, `<g transform="scale(.85)">${I.book}</g><text y="14" text-anchor="middle" font-size="34" fill="#6d4a92" stroke="#fff" stroke-width="6" paint-order="stroke">${count()}</text>`, v.tall ? 'autographs' : '', () => {
          const n = count();
          cap(n === CHARS.length ? 'You have all five autographs!' : `You have ${n} of ${CHARS.length} autographs. Tap a character to meet them!`);
        }, { r: v.tall ? 78 : 36, fill: 'url(#gBtnGold)' });
      };
      drawBook();
      T.btn(root, v, v.tall ? 800 : 1134, v.tall ? v.bot - 170 : 640, I.firework, v.tall ? 'fireworks' : '', () => {
        for (let k = 0; k < 9; k++) K.wait(k * 260).then(() => { K.fx.firework(K.rand(150, 1050), K.rand(v.top + 120, HZ - 80)); K.audio.sfx(k % 2 ? 'pop' : 'sparkle'); });
        C.cheer();
      }, { r: v.tall ? 78 : 36 });

      CHARS.forEach((ch, k) => {
        const x = v.tall ? [170, 400, 630, 860, 1060][k] : 150 + k * 225, y = cy + (v.tall && k % 2 ? 70 : 0);
        const a = new K.Actor(charG, x, y, sc, 'meet');
        a.anim.innerHTML = ch.mer ? `<ellipse cx="0" cy="-2" rx="96" ry="22" fill="#9fdcff" stroke="#7cc4ee" stroke-width="4"/><g transform="translate(0 -6)">${A.mermaid(ch.look, ch.mer)}</g>`
          : ch.pet ? `<g transform="scale(2)">${A.pet(ch.pet, PT()[ch.pet].colors[0])}</g>` : A.princess(ch.look);
        K.g(`<g transform="translate(0 ${34})">${A.label(ch.name, 26)}</g>`, a.root, { 'pointer-events': 'none' });
        K.tap(a.root, async () => {
          if (meeting) return;
          meeting = true;
          const me = C.me.busy || C.me.dragging ? C.near(x, band[0], 'girl') : C.me;
          a.happy(); a.play('a-hop', 450); K.audio.sfx('sparkle');
          if (me) { me.busy = true; await C.go(me, x + (x > 600 ? -1 : 1) * 120 * sc, band[0], 420); me.faceTo(x); }
          const n = (P.n[ch.id] = (P.n[ch.id] || 0) + 1), step = (n - 1) % 3;
          if (step === 0) {
            cap(ch.hi); a.play('a-wave', 900); if (me) me.play('a-wave', 900);
            await K.wait(2600);
          } else if (step === 1) {
            cap('Big hug!'); K.fx.hearts(x, y - 200 * sc, 7); K.audio.sfx('giggle'); a.play('a-wiggle', 800); if (me) { me.happy(); me.play('a-hop', 450); }
            await K.wait(1700);
          } else {
            cap('Here is my autograph!');
            const paper = K.g(`<rect x="-34" y="-24" width="68" height="48" rx="6" fill="#fff" stroke="#ffc2e2" stroke-width="4"/><path d="M-22 4 q8 -18 14 0 t14 0 t14 -6" stroke="#9a7fe0" stroke-width="4" fill="none" stroke-linecap="round"/>`, K.layers.fx);
            const bx = v.tall ? 400 : 66, by = v.tall ? v.bot - 170 : 640;
            K.audio.sfx('swoosh');
            await K.tween(900, (t) => K.place(paper, K.lerp(x, bx, t), K.lerp(y - 160 * sc, by, t) - Math.sin(t * Math.PI) * 160, cs * (1.4 - t * 0.6)));
            paper.remove();
            const first = !P.sigs[ch.id]; P.sigs[ch.id] = true; K.save.write(); drawBook(); K.audio.sfx('chime');
            T.daily('park-' + ch.id, 1, x, y - 220 * sc);
            if (first && count() === CHARS.length) { K.fx.confetti(70, 600, v.top); K.audio.sfx('fanfare'); cap('You met everyone! You have all five autographs!'); await K.wait(3200); }
          }
          cap(ch.facts[Math.floor((n - 1) / 1) % ch.facts.length]);
          if (me) me.busy = false;
          await K.wait(900);
          meeting = false;
        });
      });
      K.hintOnce('park', 'Welcome to Sparkle Park! Tap a character to meet them. Tap a ride to go for a spin!');
    },
  };
})();
