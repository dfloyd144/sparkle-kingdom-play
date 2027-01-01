/* Play (2): the music stage (practice, then perform), the dance party (dance until you drop, pets lick you awake),
   the too-small cribs, playing with the King and Queen, the dentist, and the lollipop shop. */
(function () {
  const A = K.art, I = A.icons, T = K.town, sh = K.shade;
  const nightSky = (v, FY) => `<rect x="-900" y="-1500" width="3000" height="${FY + 1500}" fill="url(#gNight)"/>${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 137) % 1300 - 50}" cy="${v.top + 120 + ((i * 71) % Math.max(160, FY - v.top - 200))}" r="${2 + (i % 3)}" fill="#fff" class="twinkle" style="animation-delay:-${(i % 7) * 0.3}s"/>`).join('')}`;
  const lie = (a, k) => { a.busy = true; a.stop(); a.flipG.setAttribute('transform', 'translate(140 -30) rotate(-90)'); a.z = K.g(`<text x="-150" y="-90" font-size="50" fill="#fff" opacity=".9" class="bob" style="animation-delay:-${(k % 5) * 0.3}s">z</text>`, a.root, { 'pointer-events': 'none' }); };
  const wake = (a) => { if (a.z) a.z.remove(); a.z = null; a.busy = false; a.place(); a.happy(); a.play('a-jump', 700); };

  /* ---------- the music stage ---------- */
  const NOTES = [['C', 60, '#ff5a6e'], ['D', 62, '#ff9a4a'], ['E', 64, '#ffd23f'], ['F', 65, '#6fd08a'], ['G', 67, '#6cb6ff'], ['A', 69, '#6a7bf0'], ['B', 71, '#b48cf2'], ['C', 72, '#ff7fb2']];
  const SONGS = [['Hot Cross Buns', 'E D C - E D C - C C C C D D D D E D C'], ['Mary Had a Little Lamb', 'E D C D E E E - D D D - E G G'], ['Twinkle, Twinkle', 'C C G G A A G - F F E E D D C'], ['Row Your Boat', 'C C C D E - E D E F G'], ['Ode to Joy', 'E E F G G F E D C C D E E D D']];
  K.scenes.stage = {
    enter(root) {
      const v = T.view(), tall = v.tall, cs = tall ? 1.6 : 1;
      const SY = tall ? v.top + 900 : 410, CY = tall ? v.top + 1010 : 448, BY0 = tall ? v.bot - 800 : 486, BH = tall ? 400 : 200, BW = tall ? 128 : 88, BX = 600 - BW * 4;
      T.bg(root, `<rect x="-900" y="${SY}" width="3000" height="2800" fill="#6d4a92"/><rect x="40" y="${SY - (tall ? 40 : 24)}" width="1120" height="${tall ? 60 : 36}" rx="10" fill="#d9a86a" stroke="#b08040" stroke-width="4"/>${[200, 600, 1000].map((x) => `<path d="M${x} ${v.top + (tall ? 250 : 130)} L${x - 140 * cs} ${SY - 30} H${x + 140 * cs}Z" fill="#fff6c8" opacity=".16"/>`).join('')}`, '#3b2a5c');
      const C = T.cast(root, v, { band: [SY - (tall ? 60 : 36), SY - (tall ? 50 : 30)], s: tall ? 0.8 : 0.42, pets: false, wander: false });
      const curtain = K.g([-1, 1].map((d) => `<g class="cu${d}"><rect x="${d < 0 ? 20 : 600}" y="${v.top + (tall ? 250 : 130)}" width="580" height="${SY - v.top - (tall ? 270 : 140)}" fill="#e8384f"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${(d < 0 ? 20 : 600) + 30 + i * 96}" y="${v.top + (tall ? 250 : 130)}" width="26" height="${SY - v.top - (tall ? 270 : 140)}" fill="#b8243a" opacity=".5"/>`).join('')}</g>`).join('') + `<rect x="0" y="${v.top + (tall ? 230 : 118)}" width="1200" height="${tall ? 60 : 36}" rx="12" fill="#ffd166" stroke="#e6a52e" stroke-width="4"/>`, root, { 'pointer-events': 'none' });
      T.back(root, v);
      const cap = T.caption(root, v);
      const chips = K.g('', root, { 'pointer-events': 'none' }), bars = [];
      NOTES.forEach(([n, m, c], k) => {
        const h = BH - k * (tall ? 20 : 11), b = K.g(`<rect x="${-BW / 2 + 5}" y="0" width="${BW - 10}" height="${h}" rx="${tall ? 18 : 12}" fill="${c}" stroke="${sh(c, -0.25)}" stroke-width="5"/><circle cy="${tall ? 34 : 20}" r="${tall ? 9 : 6}" fill="${sh(c, -0.3)}"/><circle cy="${h - (tall ? 34 : 20)}" r="${tall ? 9 : 6}" fill="${sh(c, -0.3)}"/><text y="${h / 2 + (tall ? 22 : 14)}" text-anchor="middle" font-size="${tall ? 64 : 40}" fill="#fff" stroke="${sh(c, -0.35)}" stroke-width="2">${n}</text>`, root, { class: 'btn', transform: `translate(${BX + BW / 2 + k * BW} ${BY0})` });
        bars.push(b); K.tap(b, () => hitBar(k));
      });
      let song = null, seq = [], idx = 0, mode = 'free', playing = false, perfBtn = null;
      const ring = (k) => { K.audio.sfx('note', NOTES[k][1]); K.replay(bars[k], 'pop', 300); };
      const show = () => {
        const per = tall ? 10 : 20, sz = tall ? 64 : 36, gap = tall ? 104 : 54; let n = -1;
        chips.innerHTML = !song ? '' : song[1].split(' ').map((t, i) => { const r = Math.floor(i / per), inRow = Math.min(per, song[1].split(' ').length - r * per), x = 600 + ((i % per) - (inRow - 1) / 2) * gap, y = CY + r * (sz + 18); if (t === '-') return ''; n++; const c = NOTES['CDEFGAB'.indexOf(t)][2], on = n === idx && mode === 'practice';
          return `<g transform="translate(${x} ${y}) scale(${on ? 1.3 : 1})" opacity="${n < idx ? 0.35 : 1}"><circle r="${sz / 2}" fill="${c}" stroke="${on ? '#fff' : sh(c, -0.25)}" stroke-width="${on ? 6 : 3}"/><text y="${sz * 0.2}" text-anchor="middle" font-size="${sz * 0.56}" fill="#fff">${t}</text></g>`; }).join('');
        bars.forEach((b, k) => b.classList.toggle('glowpulse', mode === 'practice' && seq[idx] === k));
      };
      const pick = (s) => { if (playing) return; song = s; seq = s[1].split(' ').filter((t) => t !== '-').map((t) => 'CDEFGAB'.indexOf(t)); idx = 0; mode = 'practice'; if (perfBtn) { perfBtn.remove(); perfBtn = null; } show(); cap(`Practice time! ${s[0]}. Tap the bar that glows. Read the letters!`, { keep: true }); };
      const hitBar = (k) => {
        if (playing) return; ring(k);
        if (mode !== 'practice') return;
        if (k !== seq[idx]) return;
        idx++; show();
        if (idx < seq.length) return;
        mode = 'ready'; show(); K.audio.sfx('chime'); cap('Great practice! Now it is show time. Tap the gold button to perform on stage!', { keep: true });
        perfBtn = T.btn(root, v, tall ? 600 : 1080, tall ? v.bot - 890 : 448, I.play, tall ? 'perform' : '', perform, { r: tall ? 70 : 40, fill: 'url(#gBtnGold)' }); K.replay(perfBtn, 'pop-in', 500);
      };
      const perform = async () => {
        if (playing || !song) return; playing = true; mode = 'perform'; idx = 0; show(); if (perfBtn) { perfBtn.remove(); perfBtn = null; }
        cap(`Welcome to the show! The princesses play ${song[0]}.`); K.audio.sfx('fanfare');
        K.tween(900, (e) => { curtain.querySelector('.cu-1').setAttribute('transform', `translate(${-520 * e} 0)`); curtain.querySelector('.cu1').setAttribute('transform', `translate(${520 * e} 0)`); });
        await K.wait(1500);
        const toks = song[1].split(' ');
        for (let i = 0; i < toks.length; i++) { if (toks[i] !== '-') { ring('CDEFGAB'.indexOf(toks[i])); idx++; show(); const a = C.girls[i % C.girls.length]; a.play(K.pick(['a-hop', 'a-wiggle', 'a-dance']), 420); if (i % 4 === 0) K.audio.sfx('drum'); } await K.wait(430); }
        K.audio.sfx('fanfare'); K.fx.confetti(60, 600, v.top); C.girls.forEach((a, k) => K.wait(k * 100).then(() => a.play('a-bow', 1100))); cap('Bravo! Bravo! What a wonderful show. Take a bow!'); T.daily('stage', 3, 600, v.M); K.emit('dance', {});
        await K.wait(2600); K.tween(900, (e) => { curtain.querySelector('.cu-1').setAttribute('transform', `translate(${-520 * (1 - e)} 0)`); curtain.querySelector('.cu1').setAttribute('transform', `translate(${520 * (1 - e)} 0)`); });
        playing = false; mode = 'free'; idx = 0; show();
      };
      T.row(root, v, tall ? v.bot - 240 : 748, SONGS.map((s, k) => ({ word: s[0], art: `<text y="20" text-anchor="middle" font-size="56" fill="#6d4a92">${k + 1}</text>` })), (it, k) => pick(SONGS[k]), tall ? { per: 5, gap: 156, r: 62, x: 400 } : { per: 5, gap: 92, r: 36, x: 380 });
      T.btn(root, v, tall ? 1060 : 1090, tall ? v.bot - 240 : 580, `<ellipse rx="34" ry="14" fill="#fff" stroke="#b48cf2" stroke-width="4"/><rect x="-34" y="0" width="68" height="30" fill="#ff9ec7" stroke="#b48cf2" stroke-width="4"/><ellipse cy="30" rx="34" ry="14" fill="#ff9ec7" stroke="#b48cf2" stroke-width="4"/>`, tall ? 'drum' : '', () => { K.audio.sfx('drum'); C.girls.forEach((a) => a.play('a-hop', 300)); }, { r: tall ? 66 : 40, fill: 'url(#gBtnLilac)' });
      T.btn(root, v, tall ? 900 : 1090, tall ? v.bot - 240 : 680, I.bells, tall ? 'bells' : '', () => K.audio.sfx('jingle'), { r: tall ? 66 : 40, fill: 'url(#gBtnMint)' });
      cap('Pick a song with the number buttons. First we practice. Then we perform!', { keep: true });
      K.hintOnce('stage', 'The music stage! Tap the bars to play notes. Pick a song, and tap the bar that glows to practice. When you can play it all, the curtain opens for the show!');
    },
  };

  /* ---------- the dance party ---------- */
  const MOVES = [['twirl', 'a-twirl', 60], ['jump', 'a-jump', 64], ['wiggle', 'a-wiggle', 67], ['hop', 'a-hop', 69], ['dance', 'a-dance', 72]];
  K.scenes.dance = {
    enter(root) {
      const v = T.view(), tall = v.tall, cs = tall ? 1.6 : 1, FY = tall ? v.Y(0.46) : 440, GOAL = 10;
      T.bg(root, `${Array.from({ length: 10 }, (_, i) => `<circle cx="${80 + i * 116}" cy="${v.top + (tall ? 420 : 200) + ((i * 53) % 5) * (tall ? 70 : 34)}" r="${(30 + (i % 3) * 14) * cs}" fill="${T.COL[i % 7][1]}" opacity=".35" class="twinkle" style="animation-delay:-${i * 0.21}s"/>`).join('')}
        <g transform="translate(600 ${v.top + (tall ? 380 : 190)}) scale(${cs})"><path d="M0 -90 V-40" stroke="#c9d6e8" stroke-width="5"/><circle r="44" fill="#dfe8f5" stroke="#aab8d0" stroke-width="4"/><path d="M-44 0 H44 M-38 -22 H38 M-38 22 H38 M0 -44 V44 M-22 -38 V38 M22 -38 V38" stroke="#aab8d0" stroke-width="3"/></g>
        <rect x="-900" y="${FY}" width="3000" height="2800" fill="#8a66d0"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${(i % 8) * 150}" y="${FY + Math.floor(i / 8) * (tall ? 240 : 110) + ((i % 2) ? (tall ? 120 : 55) : 0)}" width="150" height="${tall ? 120 : 55}" fill="#fff" opacity=".08"/>`).join('')}`, '#4a2c6a');
      const dim = K.g(`<rect x="-900" y="-1500" width="3000" height="3800" fill="#150a2e"/>`, root, { 'pointer-events': 'none', opacity: 0 });
      T.back(root, v);
      const cap = T.caption(root, v);
      const stars = K.g('', root, { 'pointer-events': 'none' });
      let n = 0, phase = 'dance';
      const meter = () => { stars.innerHTML = Array.from({ length: GOAL }, (_, i) => `<path d="${A.star(tall ? 30 : 17)}" transform="translate(${600 + (i - (GOAL - 1) / 2) * (tall ? 84 : 46)} ${tall ? v.top + 440 : 232})" fill="${i < n ? '#ffd166' : '#ffffff'}" opacity="${i < n ? 1 : 0.3}" stroke="#e6a52e" stroke-width="2"/>`).join(''); };
      const C = T.cast(root, v, { band: tall ? [FY + 200, v.bot - 520] : [530, 640], s: tall ? 1 : 0.55, maxPets: 3, tap: (a) => (a.kind === 'pet' && phase === 'wake' ? lick(a) : C.react(a)) });
      let lickers = C.pets;
      if (!lickers.length) lickers = [['cat', '#ffb36b', 'Whiskers'], ['dog', '#b8855a', 'Biscuit']].map(([t, c, nm], k) => { const a = new K.Actor(C.g, 200 + k * 800, C.band[1], C.s * 0.72, 'pet'); a.anim.innerHTML = A.pet(t, c); a.kind = 'pet'; a.name = nm; K.tap(a.root, () => { if (phase === 'wake') lick(a); else a.play('a-hop', 450); }); return a; });
      const lick = (p) => {
        if (p.busy) return; const g = C.girls.find((a) => a.z && !a.waking); if (!g) return;
        p.busy = true; g.waking = true; p.walkTo(g.x - 60 * g.s, g.y + 6, 560 * cs).then(() => {
          K.audio.sfx('giggle'); K.fx.hearts(g.x, g.y - 80 * g.s); p.play('a-wiggle', 700); wake(g); g.waking = false; C.say(g, K.pick(['That tickles!', 'Good morning!', 'Hee hee, stop!'])); p.busy = false;
          if (C.girls.some((a) => a.z)) return;
          phase = 'done'; K.tween(900, (e) => dim.setAttribute('opacity', 0.55 * (1 - e))); K.fx.confetti(50, 600, v.top); K.audio.sfx('fanfare'); cap('Everyone is awake! The pets gave the best wake-up licks.'); T.daily('dance', 3, 600, v.M);
          T.bar(root, v, [[I.again, 'again', () => K.go('dance'), 'url(#gBtnMint)'], [I.bed, 'cribs', () => K.go('cribs'), 'url(#gBtnLilac)']]);
        });
      };
      const sleepy = () => {
        phase = 'sleep'; bar.forEach((b) => b.remove()); cap('Yawn! So much dancing. Everyone falls asleep right on the floor.'); K.audio.sfx('chime');
        K.tween(1500, (e) => dim.setAttribute('opacity', 0.55 * e)); C.girls.forEach((a, k) => K.wait(300 + k * 220).then(() => lie(a, k)));
        K.wait(4200).then(() => { phase = 'wake'; cap('Good morning! The pets want to play. Tap a pet to send a wake-up lick!', { keep: true }); lickers.forEach((p) => p.play('a-hop', 450)); });
      };
      const bar = T.bar(root, v, MOVES.map(([w, cls, m]) => [`<text y="16" text-anchor="middle" font-size="44" fill="#6d4a92">${w[0].toUpperCase()}</text>`, w, () => {
        if (phase !== 'dance') return; K.audio.sfx('note', m); K.audio.sfx('drum'); K.voice.say(w); K.emit('dance', {});
        C.list.forEach((a, k) => { if (!a.dragging) K.wait(k * 50).then(() => a.play(cls, 900)); });
        n++; meter(); if (n >= GOAL) K.wait(1100).then(sleepy);
      }]), tall ? {} : { words: true, y: 712 });
      meter(); cap('Dance party! Tap a dance move. Fill all ten stars!', { keep: true });
      K.hintOnce('dance', 'It is a dance party! Tap the dance moves at the bottom. Dance until all ten stars light up.');
    },
  };

  /* ---------- the too-small cribs ---------- */
  const CRIB = `<ellipse cy="4" rx="74" ry="9" fill="#150a2e" opacity=".25"/><rect x="-66" y="-30" width="132" height="24" rx="8" fill="#ffd6ea" stroke="#ff9ec7" stroke-width="4"/>${[-56, -34, -12, 10, 32, 54].map((x) => `<rect x="${x - 3}" y="-74" width="6" height="48" rx="3" fill="#fff" stroke="#ff9ec7" stroke-width="2"/>`).join('')}<rect x="-68" y="-82" width="136" height="12" rx="6" fill="#fff" stroke="#ff9ec7" stroke-width="3"/><rect x="-70" y="-84" width="10" height="84" rx="4" fill="#ff9ec7"/><rect x="60" y="-84" width="10" height="84" rx="4" fill="#ff9ec7"/>`;
  const PLANKS = `${[[-50, -10, 30], [10, -6, -20], [-10, -30, 70], [44, -22, 10], [-36, -4, -8]].map(([x, y, r]) => `<rect x="${x - 26}" y="${y - 5}" width="52" height="10" rx="4" fill="#fff" stroke="#ff9ec7" stroke-width="3" transform="rotate(${r} ${x} ${y})"/>`).join('')}`;
  K.scenes.cribs = {
    enter(root) {
      const v = T.view(), tall = v.tall, S = K.save.data, n = S.looks.length, cs = tall ? 1.7 : 1.05, FY = tall ? v.Y(0.36) : 380;
      T.bg(root, `${nightSky(v, FY)}<g transform="translate(${tall ? 960 : 1040} ${v.top + (tall ? 400 : 190)}) scale(${tall ? 1.4 : 0.8})">${A.picture('MOON')}</g><rect x="-900" y="${FY}" width="3000" height="2800" fill="#4f9a6e"/><rect x="-900" y="${FY}" width="3000" height="${tall ? 24 : 14}" fill="#6fba88"/>`, '#2a2350');
      const laid = K.g('', root);
      T.back(root, v);
      const cap = T.caption(root, v);
      const per = tall ? 3 : 7, rows = Math.ceil(n / per); let broken = 0;
      S.looks.forEach((look, i) => {
        const r = Math.floor(i / per), inRow = Math.min(per, n - r * per), x = 600 + ((i % per) - (inRow - 1) / 2) * (tall ? 360 : 158), y = FY + (tall ? 330 : 150) + r * (tall ? 400 : 0);
        const el = K.g(`<g class="in"><g transform="translate(-40 -84) scale(.42)">${A.princessHead(look)}</g><rect x="58" y="-64" width="34" height="14" rx="7" fill="${look.skin || '#fde2d1'}"/><rect x="58" y="-46" width="34" height="14" rx="7" fill="${look.skin || '#fde2d1'}"/>${CRIB}</g><rect x="-90" y="-150" width="190" height="160" fill="#fff" opacity="0"/>`, root, { class: 'btn', transform: `translate(${x} ${y}) scale(${cs})` });
        let st = 0;
        K.tap(el, () => {
          if (st === 2) return;
          if (st === 0) { st = 1; K.replay(el.firstChild, 'shake', 500); K.audio.sfx('boing'); cap(`Creak! ${S.names[i]} is too big for this crib. Tap it again!`); return; }
          st = 2; broken++; el.innerHTML = PLANKS; K.audio.sfx('pop'); K.fx.poof(x, y - 50 * cs); K.audio.sfx('giggle');
          const a = new K.Princess(laid, look, x - 40 * cs, y + (tall ? 130 : 96), tall ? 0.7 : 0.42); a.flipG.setAttribute('transform', 'translate(140 -30) rotate(-90)'); K.replay(a.anim, 'pop-in', 500);
          const left = n - broken; K.fx.number(left, x, y - 170 * cs, { sayText: `Crack! ${S.names[i]} fell out onto the grass. ${n} take away ${broken} is ${left}.` });
          if (left) { cap(`${broken} ${broken === 1 ? 'crib' : 'cribs'} broke. ${left} left.`); return; }
          K.wait(2400).then(() => {
            cap('Every crib broke! Cribs are for babies. Princesses are too big. Where should we sleep?', { keep: true }); T.daily('cribs', 2, 600, v.M);
            T.bar(root, v, [[I.bed, 'beds', () => K.go('bedtime'), 'url(#gBtnLilac)'], [I.moon, 'sleeping bags', () => K.go('sleepover'), 'url(#gBtnMint)'], [`<path d="M-36 26 L0 -34 L36 26Z" fill="#ff9ec7" stroke="#e070a0" stroke-width="5" stroke-linejoin="round"/><path d="M-12 26 L0 -2 L12 26Z" fill="#5a3d7a"/>`, 'tent', () => {
              laid.innerHTML = ''; K.audio.sfx('whoosh'); K.g(`<g class="pop-in"><path d="M-300 0 L0 -330 L300 0Z" fill="#ff9ec7" stroke="#e070a0" stroke-width="10" stroke-linejoin="round"/><path d="M-130 0 L0 -210 L130 0Z" fill="#3a2a5c"/>${S.looks.slice(0, 5).map((lk, q) => `<g transform="translate(${(q - Math.min(4, n - 1) / 2) * 50} ${-70 - (q % 2) * 30}) scale(.36)">${A.princessHead(lk)}</g>`).join('')}<path d="M-130 0 L0 -210 L-24 0Z" fill="#ffc2dd" stroke="#e070a0" stroke-width="6" stroke-linejoin="round"/></g>`, root, { transform: `translate(600 ${tall ? v.bot - 520 : 700}) scale(${tall ? 1.4 : 0.8})` });
              cap('A cozy tent under the stars. Everybody fits! Good night, princesses.', { keep: true }); K.audio.sfx('chime'); K.fx.sparkle(600, v.M, { n: 20, spread: 300 });
            }, 'url(#gBtnGold)']], tall ? {} : { words: true, y: 712 });
          });
        });
      });
      cap('The princesses want to sleep in baby cribs. Will they fit? Tap a crib to find out.', { keep: true });
      K.hintOnce('cribs', 'Silly princesses! They are trying to sleep in tiny baby cribs. Tap a crib and see what happens.');
    },
  };

  /* ---------- playing with the King and Queen ---------- */
  const LOVE = ['I love you, sweet pea.', 'You are so kind.', 'I am proud of you.', 'What a great catch!', 'You make me smile.'];
  K.scenes.family = {
    enter(root) {
      const v = T.view(), tall = v.tall, HY = tall ? v.Y(0.3) : 330, PY = tall ? HY + 470 : 540, ps = tall ? 1.5 : 0.85;
      T.bg(root, `<g transform="translate(600 ${HY + 10}) scale(${tall ? 1.3 : 0.62})"><g transform="translate(-600 -460)">${A.castle()}</g></g><rect x="-900" y="${HY}" width="3000" height="2800" fill="#8fdc9a"/><rect x="-900" y="${HY}" width="3000" height="${tall ? 30 : 18}" fill="#a9e8b0"/>`, 'url(#gSky)');
      T.back(root, v);
      const cap = T.caption(root, v), g = K.g('', root);
      const mk = (art, x, nm) => { const a = new K.Actor(g, x, PY, ps); a.anim.innerHTML = art; a.name = nm; a.kind = 'parent'; K.tap(a.root, () => toss(a)); return a; };
      const king = mk(A.king(), tall ? 260 : 230, 'the King'), queen = mk(A.queen(), tall ? 940 : 970, 'the Queen'); queen.faceTo(0);
      const C = T.cast(root, v, { band: tall ? [PY + 300, v.bot - 520] : [650, 710], xs: tall ? [130, 1070] : [330, 870], s: tall ? 0.95 : 0.5, maxPets: 2, tap: (a) => (a.kind === 'girl' ? toss(a) : C.react(a)) });
      const ball = K.g(`<g transform="scale(${tall ? 1.3 : 0.8})">${I.ball}</g>`, root, { 'pointer-events': 'none' });
      const hand = (a) => ({ x: a.x + 50 * a.s * (a.face || 1), y: a.y - 150 * a.s });
      let holder = king, flying = false, catches = 0;
      K.every(() => { if (!flying) { const h = hand(holder); K.place(ball, h.x, h.y); } });
      const toss = (to) => {
        if (flying || to === holder) { to.play('a-hop', 450); return; }
        flying = true; const p0 = hand(holder), from = holder; K.audio.sfx('whoosh'); from.play('a-hop', 400); to.faceTo(from.x);
        K.tween(650, (e) => { const p1 = hand(to); K.place(ball, K.lerp(p0.x, p1.x, e), K.lerp(p0.y, p1.y, e) - Math.sin(e * Math.PI) * (tall ? 380 : 190), 1, e * 360); }).then(() => {
          holder = to; flying = false; catches++; K.audio.sfx('pop'); to.happy(); to.play('a-jump', 600); K.fx.number(catches, to.x, to.y - 330 * to.s, { sayText: catches % 5 === 0 ? `${catches} catches in a row!` : String(catches) });
          if (to.kind === 'parent' && catches % 3 === 0) cap(`${to === king ? 'The King' : 'The Queen'} says: ${K.pick(LOVE)}`);
          if (catches === 10) { T.daily('family', 3, 600, v.M); K.fx.confetti(40, 600, v.top); } K.emit('play', { t: 'family' });
        });
      };
      const hug = () => { K.audio.sfx('sparkle'); cap('Group hug! We love you, Mom and Dad!'); C.girls.forEach((a, k) => { if (a.dragging) return; const p = k % 2 ? queen : king; a.busy = true; a.walkTo(p.x + (k - 3) * 62 * a.s, p.y + 50 + (k % 3) * 16, 600 * (tall ? 1.6 : 1)).then(() => { K.fx.hearts(a.x, a.y - 240 * a.s); a.happy(); a.busy = false; }); }); K.wait(900).then(() => { king.play('a-wiggle', 900); queen.play('a-wiggle', 900); K.fx.hearts(king.x, king.y - 330 * ps); K.fx.hearts(queen.x, queen.y - 330 * ps); }); K.emit('teaGuest', {}); };
      const up = () => { const a = C.me; if (a.busy || a.dragging) return; a.busy = true; K.audio.sfx('swoosh'); cap(`Up, up, up! The King lifts ${a.name} high in the air. Wheee!`); a.walkTo(king.x + 90 * ps, king.y + 10, 700 * (tall ? 1.6 : 1)).then(() => { const y0 = a.y; king.play('a-jump', 700); return K.tween(700, (e) => a.setPos(a.x, y0 - Math.sin(e * Math.PI) * 330 * ps)); }).then(() => { a.play('a-twirl', 900); K.audio.sfx('giggle'); a.busy = false; }); };
      const dance = () => { K.audio.sfx('fanfare'); cap('Family dance party!'); [king, queen].concat(C.list).forEach((a, k) => K.wait(k * 60).then(() => a.play('a-dance', 1200))); K.emit('dance', {}); };
      T.bar(root, v, [[I.heart, 'hug', hug, 'url(#gBtnGold)'], [`<g transform="rotate(-90)">${I.arrowR}</g>`, 'up high', up, 'url(#gBtnMint)'], [I.music, 'dance', dance, 'url(#gBtnLilac)']], tall ? {} : { x: 1010, y: 742 });
      cap('Play catch with the King and Queen! Tap someone to throw them the ball.', { keep: true });
      K.hintOnce('family', 'Play with Mom and Dad, the Queen and King! Tap anyone to throw the ball to them. How many catches can you count?');
    },
  };

  /* ---------- the dentist ---------- */
  const STICK = [['star', `<path d="${A.star(30)}" fill="url(#gGold)" stroke="#e6a52e" stroke-width="3" stroke-linejoin="round"/>`], ['heart', `<path d="${A.heart(3)}" fill="#ff7fb2" stroke="#e0508a" stroke-width="3" stroke-linejoin="round"/>`], ['tooth', `<path d="M-22 -24 Q0 -36 22 -24 Q30 0 18 28 Q10 30 6 8 Q0 2 -6 8 Q-10 30 -18 28 Q-30 0 -22 -24Z" fill="#fff" stroke="#9fd2ff" stroke-width="4" stroke-linejoin="round"/><circle cx="-8" cy="-8" r="3" fill="#3a2a44"/><circle cx="8" cy="-8" r="3" fill="#3a2a44"/><path d="M-6 2 Q0 8 6 2" stroke="#3a2a44" stroke-width="2.5" fill="none" stroke-linecap="round"/>`]];
  K.scenes.dentist = {
    noCare: true,
    enter(root, opts) {
      const v = T.view(), tall = v.tall, S = K.save.data, who = opts && opts.who !== undefined ? opts.who % S.looks.length : S.cur, cs = tall ? 1.55 : 1;
      const MX = 600, MY = tall ? v.Y(0.56) : 500, TW = tall ? 98 : 68, TH = tall ? 120 : 84;
      T.bg(root, `<rect x="-900" y="${MY + (tall ? 520 : 230)}" width="3000" height="2800" fill="#bfe6d8"/><g transform="translate(${tall ? 300 : 105} ${MY - (tall ? 620 : 60)}) scale(${cs * 0.9})">${A.princessHead(S.looks[who])}</g><g transform="translate(${tall ? 900 : 1095} ${MY - (tall ? 470 : -70)}) scale(${cs * (tall ? 1.5 : 1.2)})">${A.owl()}<rect x="-26" y="-58" width="52" height="24" rx="10" fill="#dff4ff" stroke="#9fd2ff" stroke-width="3"/></g>
        <rect x="${MX - TW * 5.6}" y="${MY - TH * 1.75}" width="${TW * 11.2}" height="${TH * 3.5}" rx="${TH * 1.2}" fill="#ff9aa8" stroke="#e0607a" stroke-width="10"/><rect x="${MX - TW * 5.2}" y="${MY - TH * 1.4}" width="${TW * 10.4}" height="${TH * 2.8}" rx="${TH}" fill="#8a2a44"/><ellipse cx="${MX}" cy="${MY + TH * 0.9}" rx="${TW * 3}" ry="${TH * 0.5}" fill="#ff7f9a"/>`, '#e8f6ff');
      T.back(root, v);
      const set = T.banner(root, v, `${S.names[who]} at the dentist`), cap = T.caption(root, v);
      const teeth = []; let count = 0, phase = 'count', bugs = [], brush = null;
      for (let r = 0; r < 2; r++) for (let i = 0; i < 10; i++) {
        const x = MX + (i - 4.5) * TW, y = MY + (r ? TH * 0.72 : -TH * 0.72), el = K.g(`<g class="in"><rect x="${-TW / 2 + 5}" y="${-TH / 2}" width="${TW - 10}" height="${TH}" rx="${TW * 0.3}" fill="#fff" stroke="#d9e6f5" stroke-width="4"/></g><g class="n"></g>`, root, { class: 'btn', transform: `translate(${x} ${y})` }), t = { x, y, el, done: false };
        teeth.push(t); K.tap(el, () => {
          if (phase !== 'count' || t.done) return; t.done = true; count++; K.audio.sfx('count', count); el.querySelector('.n').innerHTML = `<text y="${tall ? 16 : 11}" text-anchor="middle" font-size="${tall ? 44 : 30}" fill="#6cb6ff">${count}</text>`; K.replay(el.firstChild, 'pop', 300); K.voice.say(String(count));
          if (count === 10) cap('Ten teeth! Now count on: eleven, twelve...'); if (count === 20) K.wait(900).then(startBrush);
        });
      }
      const startBrush = () => {
        phase = 'brush'; teeth.forEach((t) => { t.el.querySelector('.n').innerHTML = ''; }); cap('Twenty baby teeth! Grown-ups have thirty-two. Uh oh, sugar bugs! Drag the toothbrush to brush them away.', { keep: true });
        bugs = K.shuffle(teeth).slice(0, 6).map((t) => ({ t, el: K.g(`<g class="pop-in"><g class="bob"><circle r="${TW * 0.26}" fill="#b6e86a" stroke="#7fb23a" stroke-width="3"/><circle cx="-6" cy="-4" r="3" fill="#3a2a44"/><circle cx="6" cy="-4" r="3" fill="#3a2a44"/><path d="M-6 6 Q0 10 6 6" stroke="#3a2a44" stroke-width="2.5" fill="none"/></g></g>`, root, { transform: `translate(${t.x} ${t.y})`, 'pointer-events': 'none' }) }));
        brush = K.g(`<g transform="rotate(-40)"><rect x="-8" y="0" width="16" height="${90 * cs}" rx="8" fill="#ff7fb2" stroke="#d05a90" stroke-width="3"/><rect x="-14" y="${-34 * cs}" width="28" height="${36 * cs}" rx="6" fill="#fff" stroke="#9fd2ff" stroke-width="3"/></g>`, root, { 'pointer-events': 'none' }); K.place(brush, MX, MY + TH * 2.6);
        const hit = K.el('rect', { x: -900, y: -1500, width: 3000, height: 3800, fill: '#fff', opacity: 0 }, root);
        const at = (p) => {
          if (phase !== 'brush') return; const x = p.x, y = p.y - (tall ? 100 : 50); K.place(brush, x, y);
          bugs = bugs.filter((b) => { if (K.dist(x, y, b.t.x, b.t.y) > TW * 0.7) return true; b.el.remove(); K.audio.sfx('brush'); K.fx.bubbles(b.t.x, b.t.y); return false; });
          set(bugs.length ? `${bugs.length} sugar ${bugs.length === 1 ? 'bug' : 'bugs'} left` : 'All clean!');
          if (!bugs.length) { phase = 'shine'; hit.remove(); brush.remove(); K.audio.sfx('sparkle'); teeth.forEach((t, k) => K.wait(k * 60).then(() => K.fx.sparkle(t.x, t.y, { n: 3, spread: 30 }))); K.wait(1500).then(sticker); }
        };
        K.drag(hit, { start: at, move: at });
      };
      const sticker = () => {
        cap('Sparkling clean! Brush two times every day, for two minutes. Now pick a sticker!', { keep: true });
        const row = T.row(root, v, MY, STICK.map(([w, art]) => ({ word: w, art })), (it) => {
          row.g.remove(); K.g(`<g class="pop-in">${it.art}</g>`, root, { transform: `translate(${tall ? 300 : 105} ${MY - (tall ? 420 : -70)}) scale(${cs})`, 'pointer-events': 'none' }); K.audio.sfx('fanfare'); K.fx.confetti(40, 600, v.top); T.daily('dentist', 3, 600, v.M); K.emit('bath', { act: 'teeth' });
          cap(`Great job, ${S.names[who]}! Doctor Hoot is proud of you.`, { keep: true });
          T.bar(root, v, [[I.arrowR, 'next princess', () => K.go('dentist', { who: who + 1 }), 'url(#gBtnMint)']]);
        }, { per: 3, gap: tall ? 260 : 170, r: tall ? 100 : 66 });
      };
      cap(`Open wide, ${S.names[who]}! Doctor Hoot counts your teeth. Tap each tooth to count.`, { keep: true });
      K.hintOnce('dentist', 'Welcome to the dentist! Doctor Hoot the owl is very gentle. Tap each tooth to count them all.');
    },
  };

  /* ---------- the lollipop shop ---------- */
  const LC = [['pink', '#ff7fb2'], ['red', '#ff5a6e'], ['orange', '#ff9a4a'], ['yellow', '#ffd23f'], ['green', '#6fd08a'], ['blue', '#6cb6ff'], ['purple', '#b48cf2']];
  const LS = { round: 'M0 -60 A60 60 0 1 1 -0.1 -60Z', heart: 'M0 56 C-96 -14 -52 -84 0 -36 C52 -84 96 -14 0 56Z', star: A.star(68) };
  const lolly = (o) => `<rect x="-6" y="30" width="12" height="150" rx="6" fill="#fff" stroke="#d9d1e6" stroke-width="3"/><path d="${LS[o.s]}" fill="${LC[o.a][1]}" stroke="${sh(LC[o.a][1], -0.25)}" stroke-width="5" stroke-linejoin="round"/><path d="${LS[o.s]}" transform="scale(.52)" fill="${LC[o.b][1]}" stroke="${sh(LC[o.b][1], -0.2)}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="-24" cy="-30" rx="12" ry="7" fill="#fff" opacity=".6" transform="rotate(-30 -24 -30)"/>`;
  K.scenes.treats = {
    enter(root) {
      const v = T.view(), tall = v.tall, cs = tall ? 1.6 : 1, PX = tall ? 600 : 330, PY = tall ? v.top + 760 : 320, FY = tall ? v.top + 1080 : 560;
      T.bg(root, `<rect x="-900" y="${FY}" width="3000" height="2800" fill="#ffd6ea"/><rect x="-900" y="${FY - (tall ? 30 : 18)}" width="3000" height="${tall ? 30 : 18}" fill="#ff9ec7"/>${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="translate(${100 + i * 200} ${v.top + (tall ? 300 : 190)}) scale(${cs * 0.34}) rotate(${i % 2 ? 12 : -12})">${lolly({ s: ['round', 'heart', 'star'][i % 3], a: i, b: (i + 3) % 7 })}</g>`).join('')}`, '#fff6fb');
      T.back(root, v);
      const cap = T.caption(root, v);
      const cur = { s: 'round', a: 0, b: 3 }, prev = K.g('', root, { 'pointer-events': 'none' });
      const draw = () => { prev.innerHTML = lolly(cur); K.place(prev, PX, PY, tall ? 2 : 0.8); };
      const C = T.cast(root, v, { band: tall ? [FY + 250, FY + 300] : [640, 700], xs: tall ? [120, 1080] : [640, 1120], s: tall ? 0.8 : 0.5, pets: false, wander: false });
      let k = 0, want = null, served = 0, busy = false;
      const an = (w) => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w, words = (o) => `${an(LC[o.a][0])} ${o.s === 'round' ? 'circle' : o.s} with ${an(LC[o.b][0])} middle`;
      const next = () => { const a = C.girls[k % C.girls.length]; want = { s: K.pick(Object.keys(LS)), a: K.irand(0, 6), b: K.irand(0, 6) }; if (want.b === want.a) want.b = (want.a + 3) % 7; a.play('a-wave', 800); cap(`${a.name}: May I have ${words(want)}, please?`, { keep: true }); busy = false; };
      const give = () => {
        if (busy) return; busy = true; const a = C.girls[k % C.girls.length], ok = cur.s === want.s && cur.a === want.a && cur.b === want.b;
        T.toss(`<g transform="scale(.5)">${lolly(cur)}</g>`, PX, PY, a.x, a.y - 130 * a.s, cs, 600).then(() => {
          a.happy(); a.play('a-twirl', 900); K.audio.sfx('munch'); K.fx.hearts(a.x, a.y - 230 * a.s); K.emit('eat', { t: 'treat' });
          if (!ok) { cap(`${a.name}: Yum, thank you! But I asked for ${words(want)}. Can you make that one too?`, { keep: true }); busy = false; return; }
          served++; k++; K.audio.sfx('chime'); cap(`${a.name}: Thank you! That is just what I asked for.`); K.fx.number(served, a.x, a.y - 300 * a.s, {}); if (served === 3) T.daily('treats', 3, 600, v.M);
          K.wait(2200).then(next);
        });
      };
      T.row(root, v, tall ? v.bot - 640 : 480, Object.keys(LS).map((s) => ({ id: s, word: s === 'round' ? 'circle' : s, art: `<g transform="scale(.42)"><path d="${LS[s]}" fill="#ff9ec7" stroke="#e070a0" stroke-width="6" stroke-linejoin="round"/></g>` })), (it) => { cur.s = it.id; draw(); }, Object.assign({ sel: 0 }, tall ? { per: 3, gap: 220, r: 80 } : { per: 3, gap: 100, r: 40, x: 330 }));
      T.swatches(root, v, tall ? v.bot - 460 : 572, (c, n, i) => { cur.a = i; draw(); }, Object.assign({ colors: LC }, tall ? { r: 50, gap: 140 } : { x: 330, r: 22, gap: 56 }));
      T.swatches(root, v, tall ? v.bot - 320 : 630, (c, n, i) => { cur.b = i; draw(); K.voice.say(`${n} middle`); }, Object.assign({ colors: LC }, tall ? { r: 36, gap: 140 } : { x: 330, r: 15, gap: 56 }));
      T.btn(root, v, tall ? 600 : 545, tall ? v.bot - 160 : 370, I.present, 'give', give, { r: tall ? 76 : 44, fill: 'url(#gBtnGold)' });
      draw(); next();
      K.hintOnce('treats', 'The lollipop shop! Read what the princess asks for. Pick the shape, the big color, and the little color for the middle. Then tap give.');
    },
  };

  T.place('play', 'stage', 'music stage', 'Let us play music on stage!', I.music);
  T.place('play', 'dance', 'dance party', 'Dance party!', `<circle r="34" fill="#dfe8f5" stroke="#aab8d0" stroke-width="4"/><path d="M-34 0 H34 M-28 -18 H28 M-28 18 H28 M0 -34 V34 M-18 -28 V28 M18 -28 V28" stroke="#aab8d0" stroke-width="3"/>`);
  T.place('play', 'cribs', 'tiny cribs', 'The silly tiny cribs!', `<g transform="translate(0 30) scale(.56)">${CRIB}</g>`);
  T.place('play', 'family', 'Mom and Dad', 'Let us play with Mom and Dad!', I.crown);
  T.place('town', 'dentist', 'dentist', 'Let us go to the dentist!', `<g transform="scale(1.1)">${STICK[2][1]}</g>`);
  T.place('town', 'treats', 'lollipops', 'The lollipop shop!', `<g transform="translate(0 -6) scale(.5)">${lolly({ s: 'round', a: 0, b: 3 })}</g>`);
})();
