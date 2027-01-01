/* Sleepover: everyone in sleeping bags, indoors or outside in a tent. Tap a bag, then pick its color (rainbow too) and a stuffy.
   Treats, a movie with popcorn, dancing to a music-box song she picks, and going to sleep. Pets come too.
   Movie theater: pick one of three little movies (with a story to read) and share the popcorn. */
(function () {
  const A = K.art, I = A.icons, T = K.town;
  const pic = (icon, s = 0.5) => `<g transform="scale(${s})">${icon}</g>`;
  const POP = `<circle cx="-5" cy="2" r="8" fill="#fff6c2" stroke="#e6c46a" stroke-width="2"/><circle cx="6" cy="0" r="8" fill="#fff6c2" stroke="#e6c46a" stroke-width="2"/><circle cx="0" cy="-7" r="8" fill="#fffbe0" stroke="#e6c46a" stroke-width="2"/>`;
  const BUCKET = `<path d="M-40 -30 H40 L30 50 H-30Z" fill="#fff" stroke="#e0609a" stroke-width="5" stroke-linejoin="round"/><path d="M-22 -30 L-17 50 M0 -30 V50 M22 -30 L17 50" stroke="#ff7fb2" stroke-width="10"/>${[[-28, -38], [-8, -46], [12, -42], [30, -36], [-18, -58], [4, -62], [22, -56]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(1.3)">${POP}</g>`).join('')}`;

  /* ---------- little movies ---------- */
  const MOVIES = [
    { title: 'The Little Rocket', lines: ['The little rocket wanted to visit the moon.', 'It flew past the stars, higher and higher.', 'It landed softly, and said hello to the moon. The end.'],
      art: (w, h) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#2d2466"/>${Array.from({ length: 18 }, (_, i) => `<circle cx="${(((i * 97) % 100) / 100 - 0.5) * w}" cy="${(((i * 53) % 100) / 100 - 0.5) * h}" r="${2 + (i % 3)}" fill="#fff6b0"/>`).join('')}<circle cx="${w * 0.32}" cy="${-h * 0.2}" r="${h * 0.17}" fill="#fff6b0"/><circle cx="${w * 0.29}" cy="${-h * 0.24}" r="${h * 0.035}" fill="#e6d98a"/><g data-m>${pic(I.rocket, 1)}</g>`,
      step: (e, t, w, h, u) => { const p = (t % 9) / 9; K.place(e[0], K.lerp(-w * 0.42, w * 0.24, p), h * 0.3 - Math.sin((p * Math.PI) / 2) * h * 0.46, u * 0.9); } },
    { title: 'Bunny and the Carrot', lines: ['Bunny was very hungry.', 'She hopped and hopped across the meadow.', 'She found a big orange carrot. Crunch! The end.'],
      art: (w, h) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#b9e0ff"/><rect x="${-w / 2}" y="${h * 0.22}" width="${w}" height="${h}" fill="#93d9a9"/><circle cx="${-w * 0.34}" cy="${-h * 0.28}" r="${h * 0.12}" fill="#ffe27f"/><g transform="translate(${w * 0.36} ${h * 0.24}) scale(${h / 260})">${I.carrot}</g><g data-m>${A.pet('bunny', '#ffffff')}</g>`,
      step: (e, t, w, h, u) => { const p = (t % 8) / 8; K.place(e[0], K.lerp(-w * 0.42, w * 0.22, p), h * 0.34 - Math.abs(Math.sin(p * Math.PI * 6)) * h * 0.2, u * 0.62); } },
    { title: 'Whale Song', lines: ['The big blue whale sang a song.', 'Her friend the octopus heard it from far away.', 'They swam together, all the way home. The end.'],
      art: (w, h) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#4aa8e8"/><rect x="${-w / 2}" y="${h * 0.34}" width="${w}" height="${h}" fill="#ffe6a8"/><g data-m>${(T.SEA || []).filter((s) => s.id === 'whale').map((s) => s.art).join('')}</g><g data-m>${(T.SEA || []).filter((s) => s.id === 'octopus').map((s) => s.art).join('')}</g>`,
      step: (e, t, w, h, u) => { const p = (t % 10) / 10; K.place(e[0], K.lerp(-w * 0.7, w * 0.7, p), Math.sin(t) * h * 0.06 - h * 0.1, u * 1.1); K.place(e[1], w * 0.32 - p * w * 0.25, h * 0.16 + Math.sin(t * 1.5) * h * 0.05, u * 0.5); } },
  ];
  /** A screen that plays the little movies. */
  T.movie = (parent, x, y, w, h) => {
    const id = 'cMov' + Math.floor(Math.random() * 1e6);
    const g = K.g(`<defs><clipPath id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14"/></clipPath></defs>
      <rect x="${-w / 2 - 12}" y="${-h / 2 - 12}" width="${w + 24}" height="${h + 24}" rx="20" fill="#5a4a7a"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="#efe6fb"/><g clip-path="url(#${id})" class="mv"></g>`, parent, { transform: `translate(${x} ${y})` });
    const mv = g.querySelector('.mv');
    let stop = null;
    const api = {
      g, on: -1,
      play(i) { api.stop(); api.on = i; const M = MOVIES[i]; mv.innerHTML = M.art(w, h); const els = Array.from(mv.querySelectorAll('[data-m]')); let t = 0; stop = K.every((dt) => { t += dt; M.step(els, t, w, h, h / 200); }); },
      stop() { if (stop) stop(); stop = null; api.on = -1; mv.innerHTML = ''; },
    };
    return api;
  };
  /** Read a movie's story, one line at a time. */
  const tell = (cap, M, alive) => { M.lines.forEach((l, k) => K.wait(1200 + k * 5600).then(() => { if (alive()) cap(l, { ms: 5200 }); })); };

  /* ===================== SLEEPOVER ===================== */
  const BAGC = ['#ff9ec7', '#c9a6ff', '#9fd2ff', '#a6eec0', '#ffe27f', '#ffb38a', '#ff7d9c', 'rainbow'];
  const BAGW = ['pink', 'purple', 'blue', 'green', 'yellow', 'orange', 'red', 'rainbow'];
  const STUFF = ['bunny', 'cat', 'dog', 'panda', 'penguin', 'axolotl', 'koala', 'lamb'];
  const RB = `<linearGradient id="gBagRb" x1="0" y1="0" x2="0" y2="1">${['#ff9ec7', '#ffc28a', '#fff08a', '#a6eec0', '#9fd2ff', '#c9a6ff'].map((c, i) => `<stop offset="${i / 6}" stop-color="${c}"/><stop offset="${(i + 1) / 6}" stop-color="${c}"/>`).join('')}</linearGradient>`;

  K.scenes.sleepover = {
    enter(root) {
      const v = T.view(), S = K.save.data, SO = T.state('sleepover', { out: false, bags: [] }), PT = A.PET_TYPES;
      if (!Array.isArray(SO.bags)) SO.bags = [];
      S.looks.forEach((_, i) => { if (!SO.bags[i]) SO.bags[i] = { c: i % 7, st: i % STUFF.length }; });
      const cs = v.tall ? 1.4 : 0.8, n = S.looks.length, out = !!SO.out;
      const L = v.tall
        ? { bag: (i) => (i < 4 ? [150 + i * 300, v.bot - 1330] : [300 + (i - 4) * 300, v.bot - 950]), scr: [600, v.bot - 1720, 560, 320], pet: (k) => [210 + k * 260, v.bot - 690], pal: [v.bot - 545, v.bot - 385], act: v.bot - 185, floor: v.bot - 1500 }
        : { bag: (i) => [100 + i * 140, 450], scr: [520, 220, 330, 190], pet: (k) => [k % 2 ? 1075 : 125, 655 + Math.floor(k / 2) * 80], pal: [628, 712], act: 0, floor: 330 };
      // the place: a cozy room, or a tent under the stars
      if (out) {
        T.bg(root, `${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 197) % 1200}" cy="${v.top + (((i * 131) % 100) / 100) * (L.floor - v.top)}" r="${2 + (i % 3)}" fill="#fff6b0" opacity=".9"/>`).join('')}
          <g transform="translate(${v.tall ? 1010 : 1090} ${v.top + (v.tall ? 300 : 120)}) scale(${cs})"><path d="M10 -40 A42 42 0 1 0 40 10 A32 32 0 1 1 10 -40Z" fill="#fff6b0"/></g>
          <rect x="-900" y="${L.floor}" width="3000" height="2600" fill="#3f7a5a"/>
          <path d="M${600 - 560 * (v.tall ? 1 : 0.95)} ${v.tall ? v.bot - 620 : 600} L600 ${L.floor - (v.tall ? 330 : 190)} L${600 + 560 * (v.tall ? 1 : 0.95)} ${v.tall ? v.bot - 620 : 600}Z" fill="#ff8fc0" stroke="#e0609a" stroke-width="8" stroke-linejoin="round"/>
          <path d="M${600 - 440 * (v.tall ? 1 : 0.95)} ${v.tall ? v.bot - 620 : 600} L600 ${L.floor - (v.tall ? 250 : 140)} L${600 + 440 * (v.tall ? 1 : 0.95)} ${v.tall ? v.bot - 620 : 600}Z" fill="#6a4a8a"/>`, '#2d2466');
      } else {
        T.bg(root, `<rect x="-900" y="${L.floor}" width="3000" height="2600" fill="#b89ac8"/><rect x="-900" y="${L.floor}" width="3000" height="${14 * cs}" fill="#fff" opacity=".8"/>
          <g transform="translate(${v.tall ? 1000 : 1060} ${L.floor - (v.tall ? 420 : 190)}) scale(${cs})"><rect x="-80" y="-100" width="160" height="200" rx="14" fill="#2d2466" stroke="#fff" stroke-width="10"/><path d="M10 -50 A34 34 0 1 0 34 -4 A26 26 0 1 1 10 -50Z" fill="#fff6b0"/><circle cx="-40" cy="40" r="4" fill="#fff6b0"/><circle cx="40" cy="60" r="3" fill="#fff6b0"/><path d="M0 -100 V100 M-80 0 H80" stroke="#fff" stroke-width="6"/></g>
          <ellipse cx="600" cy="${v.tall ? v.bot - 1120 : 470}" rx="${v.tall ? 590 : 590}" ry="${v.tall ? 520 : 150}" fill="#ffd1e8" opacity=".55"/>`, '#8a78c0');
      }
      K.g(`<defs>${RB}</defs>`, root);
      const scr = T.movie(root, ...L.scr);
      const cap = T.caption(root, v);
      T.back(root, v);
      T.btn(root, v, v.tall ? 1090 : 165, v.tall ? v.top + 70 : 150, out ? `<g transform="scale(.75)">${T.PIC.house}</g>` : `<path d="M-34 26 L0 -30 L34 26Z" fill="#ff8fc0" stroke="#e0609a" stroke-width="4" stroke-linejoin="round"/><path d="M-10 26 L0 4 L10 26Z" fill="#6a4a8a"/>`, '', () => { SO.out = !SO.out; K.save.write(); K.voice.say(SO.out ? 'Sleepover in the tent!' : 'Sleepover inside!'); K.go('sleepover'); }, { r: v.tall ? 62 : 40 });

      /* ---------- sleeping bags ---------- */
      const bagG = K.g('', root), bags = [];
      const stuffy = (st) => `<g transform="translate(52 34) scale(.44)">${A.pet(STUFF[st], PT[STUFF[st]].colors[0])}</g>`;
      const bagArt = (i) => {
        const b = SO.bags[i], c = BAGC[b.c % BAGC.length], fill = c === 'rainbow' ? 'url(#gBagRb)' : c, d = c === 'rainbow' ? '#b79cff' : K.shade(c, -0.24);
        return `<ellipse cx="0" cy="-70" rx="64" ry="36" fill="#fff" stroke="#e8d8f0" stroke-width="3"/><g class="hd" transform="translate(0 -74) scale(.5)">${A.princessHead(S.looks[i])}</g>
          <rect x="-68" y="-46" width="136" height="204" rx="42" fill="${fill}" stroke="${d}" stroke-width="5"/><path d="M-68 -8 Q0 24 68 -8" stroke="${d}" stroke-width="5" fill="none"/><path d="M0 12 V152" stroke="${d}" stroke-width="3" stroke-dasharray="8 8"/>${stuffy(b.st % STUFF.length)}
          <rect x="-72" y="-120" width="144" height="284" fill="#fff" opacity="0"/>`;
      };
      let sel = 0, busy = false;
      const ring = K.g(`<rect x="-80" y="-128" width="160" height="296" rx="50" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="16 12" opacity=".9"/>`, bagG, { 'pointer-events': 'none' });
      const select = (i, quiet) => { sel = i; const [x, y] = L.bag(i); K.place(ring, x, y, cs); if (!quiet) { K.audio.sfx('pop'); T.word(v, S.names[i], x, y - 190 * cs); } };
      for (let i = 0; i < n; i++) {
        const [x, y] = L.bag(i), g = K.g(bagArt(i), bagG, { transform: `translate(${x} ${y}) scale(${cs})` });
        bags.push({ g, x, y, hx: x, hy: y - 74 * cs });
        K.tap(g, () => { if (!busy) select(i); });
      }
      select(S.cur < n ? S.cur : 0, true);
      const redo = () => { bags[sel].g.innerHTML = bagArt(sel); K.save.write(); K.replay(bags[sel].g, 'pop', 400); };
      // pets curl up nearby
      K.pets.list().slice(0, 4).forEach((p, k) => {
        const [x, y] = L.pet(k), g = K.g(`<g class="in">${A.pet(p.type, p.color)}</g>`, bagG, { transform: `translate(${x} ${y}) scale(${cs * 0.6})` });
        K.tap(g, () => { K.replay(g.firstChild, 'pop', 500); K.audio.sfx('giggle'); T.word(v, p.name, x, y - 140 * cs); });
      });

      /* ---------- pick a bag color and a stuffy ---------- */
      const pr = v.tall ? 56 : 34, px = (k) => (v.tall ? 96 + k * 144 : 250 + k * 100);
      BAGC.forEach((c, k) => K.button(root, px(k), L.pal[0], `<rect x="-22" y="-28" width="44" height="56" rx="16" fill="${c === 'rainbow' ? 'url(#gBagRb)' : c}" stroke="${c === 'rainbow' ? '#b79cff' : K.shade(c, -0.24)}" stroke-width="4"/>`, () => { if (busy) return; SO.bags[sel].c = k; redo(); K.voice.say(`${BAGW[k]} sleeping bag`); }, { r: pr }));
      STUFF.forEach((t, k) => K.button(root, px(k), L.pal[1], `<g transform="translate(0 30) scale(.5)">${A.pet(t, PT[t].colors[0])}</g>`, () => { if (busy) return; SO.bags[sel].st = k; redo(); K.voice.say(`${PT[t].word} stuffy`); }, { r: pr }));

      /* ---------- things to do ---------- */
      const feed = async (word, art, fx, fy) => {
        T.word(v, word, fx, fy - 130 * cs);
        for (const b of bags) { T.toss(art, fx, fy, b.hx, b.hy + 14 * cs, cs * 0.9); await K.wait(170); }
        await K.wait(500); K.audio.sfx('munch'); K.wait(300).then(() => K.audio.sfx('munch'));
      };
      const TREATS = [['cookies', pic(I.cookie)], ['cupcakes', pic(I.cupcake)], ['apples', pic(I.apple)], ['strawberries', pic(A.topping('strawberry'), 2.2)]];
      let ti = 0, dim = null, token = 0;
      const lights = (op, all) => { if (dim) dim.remove(); dim = null; if (!op) return; dim = K.el('rect', { x: -900, y: -1500, width: 3000, height: 3800, fill: '#1d1650', opacity: op, 'pointer-events': 'none' }, root); root.insertBefore(dim, all ? bagG.nextSibling : scr.g); };
      const bucket = K.g(`<g class="in">${BUCKET}</g><circle r="70" fill="#fff" opacity="0"/>`, root, { transform: `translate(${L.scr[0] + L.scr[2] / 2 + (v.tall ? 130 : 90)} ${L.scr[1] + L.scr[3] * 0.25}) scale(${cs * 0.9})` });
      K.tap(bucket, () => { if (busy) return; K.replay(bucket.firstChild, 'pop', 400); feed('popcorn', `<g transform="scale(1.6)">${POP}</g>`, L.scr[0] + L.scr[2] / 2 + (v.tall ? 130 : 90), L.scr[1]); });
      const acts = [
        ['treats', pic(I.cupcake, 0.8), () => { const [w, a] = TREATS[ti++ % TREATS.length]; feed(w, a, 600, v.tall ? v.bot - 760 : 560); }],
        ['movie', `<g transform="scale(.7)">${T.PIC.movies}</g>`, () => {
          const my = ++token;
          if (scr.on >= 0) { scr.stop(); lights(0); cap('The movie is over.'); return; }
          const i = (SO.mv = ((SO.mv || 0) + 1) % MOVIES.length); scr.play(i); lights(0.28);
          cap(`Movie night! ${MOVIES[i].title}. Tap the popcorn to share it.`); tell(cap, MOVIES[i], () => my === token && scr.on === i && K.curName === 'sleepover');
        }],
        ['dance', pic(I.music, 0.8), () => {
          const pop = K.g(`<rect x="60" y="${v.M - (v.tall ? 330 : 150)}" width="1080" height="${v.tall ? 520 : 300}" rx="40" fill="#fff" opacity=".97" stroke="#ffc2e2" stroke-width="6"/><g transform="translate(600 ${v.M - (v.tall ? 250 : 110)})">${A.label('Pick a song from the music box', v.tall ? 44 : 28)}</g>`, root);
          K.audio.SONGS.forEach((sg, k) => T.btn(pop, v, 600 + (k - (K.audio.SONGS.length - 1) / 2) * (v.tall ? 250 : 220), v.M - (v.tall ? 60 : 10), I.music, sg.name, () => { pop.remove(); dance(sg); }, { r: v.tall ? 80 : 52 }));
        }],
        ['sleep', pic(I.moon, 0.8), () => {
          busy = true; scr.stop(); token++; lights(0.6, true);
          try { K.audio.setTrack('lullaby'); } catch (e) { /* ignore */ }
          cap('Good night, everyone. Sweet dreams.');
          const z = K.g(bags.map((b, k) => `<g class="bob" style="animation-delay:-${k * 0.4}s"><text x="${b.hx + 40 * cs}" y="${b.hy - 50 * cs}" font-size="${50 * cs}" fill="#fff6d8">z</text></g>`).join(''), root, { 'pointer-events': 'none' });
          const wake = K.el('rect', { x: -900, y: -1500, width: 3000, height: 3800, fill: '#fff', opacity: 0 }, root);
          K.wait(2500).then(() => cap('Tap anywhere when it is morning.', { say: false }));
          K.tap(wake, () => {
            wake.remove(); z.remove(); lights(0); busy = false;
            try { K.audio.setTrack(K.audio.song || 'kingdom'); } catch (e) { /* ignore */ }
            K.audio.sfx('fanfare'); cap('Good morning! What a fun sleepover.'); T.daily('sleepover', 2, 600, v.M);
          });
        }],
      ];
      acts.forEach(([word, icon, fn], k) => T.btn(root, v, v.tall ? 300 + k * 200 : 1110, v.tall ? L.act : 200 + k * 118, icon, v.tall ? word : '', () => { if (!busy) fn(); }, { r: v.tall ? 72 : 42, fill: 'url(#gBtnGold)' }));

      const dance = async (sg) => {
        busy = true; scr.stop(); token++; lights(0);
        try { K.audio.setTrack(sg.id); } catch (e) { /* ignore */ }
        cap(S.settings.music ? `Dance party! This is the ${sg.name}.` : `Dance party! Tap the music button at the top to hear the ${sg.name}.`);
        const dg = K.g('', root), neck = T.state('neck', {});
        const ds = bags.map((b, i) => { b.g.querySelector('.hd').setAttribute('display', 'none'); const a = new K.Princess(dg, S.looks[i], b.x, b.y + 150 * cs, cs * 0.8); if (neck[i]) T.wear(a, neck[i]); return a; });
        for (let k = 0; k < 11; k++) {
          ds.forEach((a, i) => { a.face = (k + i) % 2 ? 1 : -1; a.place(); a.play(k % 4 === 3 ? 'a-twirl' : 'a-dance', 1000); });
          if (k % 3 === 0) K.fx.sparkle(K.rand(150, 1050), L.bag(0)[1], { n: 10, spread: 200 });
          await K.wait(1050);
        }
        dg.remove(); bags.forEach((b) => b.g.querySelector('.hd').removeAttribute('display'));
        try { K.audio.setTrack(K.audio.song || 'kingdom'); } catch (e) { /* ignore */ }
        cap('What great dancing!'); busy = false;
      };
      K.hintOnce('sleepover', 'It is a sleepover! Tap a sleeping bag, then pick its color and a stuffy. Try the treats, the movie, and the dance party!');
    },
  };

  /* ===================== MOVIE THEATER ===================== */
  K.scenes.movies = {
    enter(root) {
      const v = T.view(), S = K.save.data, cs = v.tall ? 1.5 : 0.85, n = S.looks.length;
      const sw = v.tall ? 1000 : 620, shh = sw * 0.56, sy = v.tall ? v.top + 330 + shh / 2 : 90 + shh / 2;
      T.bg(root, `<path d="M-900 ${v.top - 200} H2100 V${sy + shh / 2 + 80 * cs} H-900Z" fill="#5a2a5a"/>
        ${[-1, 1].map((k) => `<path d="M${600 + k * (sw / 2 + 30)} ${sy - shh / 2 - 60} q${k * 60} ${shh / 2} ${k * 10} ${shh + 120} H${600 + k * 900} V${sy - shh / 2 - 60}Z" fill="#c9305a"/>`).join('')}`, '#3a2452');
      const scr = T.movie(root, 600, sy, sw, shh);
      const cap = T.caption(root, v);
      T.back(root, v);
      // seats, everyone facing us
      const rows = v.tall ? [[0, 1, 2, 3], [4, 5, 6]] : [[0, 1, 2, 3, 4, 5, 6]], seats = [];
      const y0 = v.tall ? sy + shh / 2 + 330 : 560, gap = v.tall ? 280 : 160;
      rows.forEach((row, r) => row.filter((i) => i < n).forEach((i, k, arr) => {
        const x = 600 + (k - (arr.length - 1) / 2) * gap, y = y0 + r * (v.tall ? 330 : 0);
        const g = K.g(`<g class="in"><g transform="translate(0 -96) scale(.62)">${A.princessHead(S.looks[i])}</g></g><rect x="-74" y="-66" width="148" height="110" rx="26" fill="#c9305a" stroke="#8a1e3e" stroke-width="5"/><rect x="-90" y="-30" width="26" height="80" rx="10" fill="#8a1e3e"/><rect x="64" y="-30" width="26" height="80" rx="10" fill="#8a1e3e"/>`, root, { transform: `translate(${x} ${y}) scale(${cs})` });
        seats.push({ x, y: y - 96 * cs, g });
        K.tap(g, () => { K.replay(g.firstChild, 'pop', 500); K.audio.sfx('giggle'); T.word(v, S.names[i], x, y - 230 * cs); });
      }));
      K.pets.list().slice(0, 3).forEach((p, k) => {
        const x = v.tall ? 200 + k * 400 : [80, 1000, 1120][k], y = v.tall ? y0 + 560 : 705;
        const g = K.g(`<g class="in">${A.pet(p.type, p.color)}</g>`, root, { transform: `translate(${x} ${y}) scale(${cs * 0.6})` });
        K.tap(g, () => { K.replay(g.firstChild, 'pop', 500); T.word(v, p.name, x, y - 150 * cs); });
      });
      let token = 0, eaten = 0;
      const by = v.tall ? v.bot - 190 : 735;
      MOVIES.forEach((M, k) => T.btn(root, v, v.tall ? 240 + k * 180 : 330 + k * 130, by, `<text y="18" text-anchor="middle" font-size="52" fill="#6d4a92">${k + 1}</text>`, v.tall ? `movie ${k + 1}` : '', () => {
        const my = ++token; scr.play(k); K.audio.sfx('chime');
        cap(`Now showing: ${M.title}.`); tell(cap, M, () => my === token && K.curName === 'movies');
      }, { r: v.tall ? 70 : 42, fill: 'url(#gBtnGold)' }));
      const bx = v.tall ? 880 : 800;
      const bucket = K.g(`<g class="in"><g transform="scale(.9)">${BUCKET}</g></g><circle r="70" fill="#fff" opacity="0"/>`, root, { transform: `translate(${bx} ${by - 6}) scale(${cs * 0.85})`, class: 'btn' });
      K.tap(bucket, async () => {
        K.replay(bucket.firstChild, 'pop', 400);
        for (const s of seats) { T.toss(`<g transform="scale(1.6)">${POP}</g>`, bx, by - 60 * cs, s.x, s.y + 14 * cs, cs); await K.wait(150); }
        await K.wait(450); K.audio.sfx('munch'); eaten += seats.length;
        T.word(v, `${eaten}`, bx, by - 200 * cs, { sayText: `${eaten} pieces of popcorn. Counting by ${seats.length}s!` });
      });
      K.hintOnce('movies', 'Welcome to the movies! Tap one, two or three to pick a movie. Tap the popcorn to share it.');
    },
  };
})();
