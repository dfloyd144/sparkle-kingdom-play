/* Royal School: multiplying as "groups of dots" and dividing as "sharing fairly", the way it is drawn on paper.
   Both start with the picture already made, then she makes the picture herself, then she tries without one. */
(function () {
  const A = K.art, M = K.schoolModes;
  if (!M) return;
  const win = (n, x = 600, y = 420) => { K.audio.sfx('fanfare'); K.fx.sparkle(x, y - 170, { n: 22, spread: 160 }); K.fx.stars(n, x, y); };
  const level = (n) => (n < 5 ? 0 : n < 12 ? 1 : n < 22 ? 2 : 3);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const green = (g) => { const r = g.querySelector('.cr'); r.setAttribute('fill', '#c9f7dd'); r.setAttribute('stroke', '#5fc48a'); };
  const pick3 = (ans, pool) => { const o = [ans]; K.shuffle(pool).forEach((v) => { if (o.length < 3 && v > 0 && !o.includes(v)) o.push(v); }); for (let d = 1; o.length < 3; d++) if (!o.includes(ans + d)) o.push(ans + d); return K.shuffle(o); };
  // "show me" button for the no-picture level
  const showBtn = (c, fn) => {
    const g = K.g(`<g class="inner pop-in"><circle r="74" fill="#fff6d8" stroke="#ffd166" stroke-width="7"/><g transform="translate(0 -14) scale(.9)">${A.icons.magnifier || ''}</g><text y="46" text-anchor="middle" font-size="28" fill="#6d4a92">show me</text></g>`, c.page, { class: 'btn', transform: 'translate(345 250)' });
    K.tap(g, () => { g.remove(); fn(); });
    return g;
  };

  /* ================= TIMES: a × b means a groups of b dots ================= */
  const RINGS = {
    2: [[235, 250], [455, 250], 92], 3: [[190, 250], [345, 250], [500, 250], 70],
    4: [[250, 175], [440, 175], [250, 330], [440, 330], 68], 5: [[195, 175], [345, 175], [495, 175], [270, 330], [420, 330], 66],
  };
  const dotSpots = (b, R) => {
    const cols = b <= 3 ? b : b <= 4 ? 2 : b <= 6 ? 3 : b <= 8 ? 4 : 5, rows = Math.ceil(b / cols);
    const d = Math.min(R * 0.26, (R * 0.9) / (cols * 1.25)), gap = d * 2.5, out = []; // as big as fits the ring, so a phone shows them clearly
    for (let k = 0; k < b; k++) { const r = Math.floor(k / cols), inRow = r === rows - 1 ? b - r * cols : cols; out.push([((k % cols) - (inRow - 1) / 2) * gap, (r - (rows - 1) / 2) * gap, d]); }
    return out;
  };
  M.times = {
    icon: `<text y="16" text-anchor="middle" font-size="48" fill="#6d4a92">2<tspan fill="#ff5fa2">×</tspan>3</text>`,
    say: 'Groups of dots! This is multiplying.',
    run(c) {
      const SC = c.SC; SC.timesRight = SC.timesRight || 0;
      let lvl = level(SC.timesRight);
      if (K.learn.struggling('times') && lvl > 0) lvl--;
      let a, b;
      if (lvl === 0) { a = K.irand(2, 3); b = K.irand(1, 3); }
      else if (lvl === 1) { a = K.irand(2, 4); b = K.irand(2, 5); }
      else if (lvl === 2) { a = K.irand(2, 5); b = K.pick([2, 2, 5, 5, 10, 3, 4]); }
      else { a = K.irand(2, 5); b = K.irand(2, 10); }
      const redo = Math.random() < 0.35 && K.learn.tricky('times').map((f) => f.match(/^(\d+)x(\d+)$/)).filter(Boolean).find((m) => +m[1] <= 5 && +m[2] <= (lvl < 2 ? 5 : 10));
      if (redo) { a = +redo[1]; b = +redo[2]; }
      if (`${a}x${b}` === SC.lastTimes) a = a === 2 ? 3 : a - 1;
      SC.lastTimes = `${a}x${b}`;
      const ans = a * b, spots = RINGS[a], R = spots[spots.length - 1];
      const sentence = (q) => `<text x="850" y="228" text-anchor="middle" font-size="92" fill="#6d4a92">${a} <tspan fill="#ff5fa2">×</tspan> ${b}${q === null ? '' : ` <tspan fill="#ff5fa2">=</tspan> <tspan fill="#5fc48a">${q}</tspan>`}</text>`;
      c.page.innerHTML = `<g class="rings"></g><g class="sent">${sentence(null)}</g>
        <text x="850" y="290" text-anchor="middle" font-size="44" fill="#a48bc4"><tspan fill="#ff5fa2">${a}</tspan> ${a === 1 ? 'group' : 'groups'} of <tspan fill="#6d4a92">${b}</tspan></text>
        <text class="adds" x="850" y="342" text-anchor="middle" font-size="${a > 4 ? 32 : 38}" fill="#c9b49a"></text>
        <text class="ask" x="822" y="390" text-anchor="middle" font-size="28" fill="#a48bc4">how many dots in all?</text>`;
      const ringG = c.page.querySelector('.rings'), sentG = c.page.querySelector('.sent');
      let rings = [], filled = 0, counted = 0;
      const ask = c.page.querySelector('.ask');
      // the next empty ring pulses, so it is plain that the rings are for tapping (the voice may be off)
      const nudge = () => {
        const next = rings.find((g) => !g.dataset.f);
        rings.forEach((g) => g.querySelector('.rg').classList.toggle('tapme', g === next));
        ask.textContent = next ? 'tap a ring to fill it' : 'how many dots in all?';
      };
      const fill = (g) => {
        if (g.dataset.f) return false;
        g.dataset.f = '1'; filled++;
        g.querySelector('.ghost').innerHTML = '';
        g.querySelector('.dots').innerHTML = dotSpots(b, R).map(([x, y, d], k) => `<circle class="pop-in" style="animation-delay:${k * 0.05}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${d.toFixed(1)}" fill="#ff7fb2" stroke="#fff" stroke-width="2"/>`).join('');
        g.querySelector('.rg').setAttribute('stroke-dasharray', '');
        nudge();
        return true;
      };
      const tally = (g, say) => {
        if (g.dataset.c) return;
        g.dataset.c = '1'; counted++;
        g.querySelector('.rg').setAttribute('stroke', '#ffd166'); g.querySelector('.rg').setAttribute('fill', '#fff8dc');
        const m = g.transform.baseVal[0].matrix; K.fx.number(counted * b, m.e, m.f - R - 6, { say });
      };
      const draw = (full) => {
        ringG.innerHTML = '';
        rings = Array.from({ length: a }, (_, i) => {
          // an empty ring shows faint outlines where its dots will go, so it never looks like the picture is missing
          const ghost = full ? '' : dotSpots(b, R).map(([x, y, d]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(d - 1).toFixed(1)}" fill="none" stroke="#cdb8ee" stroke-width="2.5" stroke-dasharray="4 4"/>`).join('');
          const g = K.g(`<circle class="rg" r="${R}" fill="#fff" stroke="#c9a6ff" stroke-width="6" stroke-dasharray="${full ? '' : '12 10'}"/><g class="ghost">${ghost}</g><g class="dots"></g>`, ringG, { class: 'btn', transform: `translate(${spots[i][0]} ${spots[i][1]})` });
          if (full) fill(g);
          // empty ring: a tap puts the dots in; full ring: a tap counts it (skip counting)
          K.tap(g, () => { if (fill(g)) { K.audio.sfx('pop'); tally(g, true); } else tally(g, true); });
          return g;
        });
        filled = full ? a : 0; counted = 0;
        nudge();
      };
      const countTogether = async () => {
        if (!rings.length) draw(false);
        rings.forEach((g) => { delete g.dataset.c; g.querySelector('.rg').setAttribute('stroke', '#c9a6ff'); g.querySelector('.rg').setAttribute('fill', '#fff'); });
        counted = 0;
        for (const g of rings) { if (!c.alive('times')) return; if (fill(g)) K.audio.sfx('pop'); K.replay(g, 'pop', 400); tally(g, true); await K.wait(820); }
      };
      let peeked = false, sb = null;
      if (lvl === 0) draw(true);
      else if (lvl === 3) sb = showBtn(c, () => { peeked = true; draw(false); K.voice.say(`Tap each ring to put ${b} in it.`); });
      else draw(false);
      K.voice.say(lvl === 0 ? `${a} groups of ${b}. How many dots in all? Tap a group to count it.`
        : lvl === 3 ? `${a} times ${b}. That means ${a} groups of ${b}. How many in all?`
          : `${a} times ${b} means ${a} groups of ${b}. Tap each ring to put ${plural(b, 'dot')} in it. How many in all?`);
      let tries = 0;
      c.answers.dataset.done = '';
      pick3(ans, [a + b, ans + b, ans - b, ans + a, ans - a, ans + 1, ans - 1]).forEach((v, i) => c.card(300 + i * 300, 610, 220, 150, `<text y="34" text-anchor="middle" font-size="100" fill="#6d4a92">${v}</text>`, async (g) => {
        if (c.answers.dataset.done) return;
        c.answers.dataset.done = '1';
        if (v === ans) {
          green(g);
          SC.timesRight++; K.save.write(); K.learn.record('times', `${a}x${b}`, tries === 0);
          if (sb && sb.isConnected) sb.remove();
          await countTogether();
          if (!c.alive('times')) return;
          sentG.innerHTML = sentence(ans);
          c.page.querySelector('.adds').textContent = `${Array(a).fill(b).join(' + ')} = ${ans}`;
          c.page.querySelector('.ask').textContent = '';
          win(tries === 0 ? (lvl === 3 && !peeked ? 5 : lvl >= 1 ? 4 : 3) : 1, 600, 420); K.emit('times');
          K.voice.say(`${a} groups of ${b} make ${ans}. ${a} times ${b} equals ${ans}! ${lvl >= 2 && a !== b && Math.random() < 0.4 ? `And ${b} groups of ${a} make ${ans} too!` : K.pick(['Super multiplying!', 'You are a math star!', 'Great groups!'])}`);
          const up = { 5: 'Level up! Now you put the dots in the rings.', 12: 'Level up! Now we count by twos, fives and tens!', 22: 'Level up! Try it in your head. Tap show me if you want the rings.' }[SC.timesRight];
          if (up) K.wait(4200).then(() => { if (c.alive('times')) K.voice.say(up); });
          await K.wait(up ? 7000 : 4600);
          if (c.alive('times')) this.run(c);
        } else {
          tries++;
          K.audio.sfx('boing'); K.replay(g.firstChild, 'shake', 600);
          K.voice.say(v === a + b ? `${v} is ${a} plus ${b}. Times means groups. Let's count ${a} groups of ${b}!` : `Not ${v}. Let's count the groups together!`);
          await K.wait(v === a + b ? 4200 : 1800);
          if (!c.alive('times')) return;
          if (sb && sb.isConnected) sb.remove();
          peeked = true;
          await countTogether();
          delete c.answers.dataset.done;
          K.voice.say('How many dots in all?');
        }
      }));
    },
  };

  /* ================= SHARE: T ÷ g means T treats shared fairly onto g plates ================= */
  M.share = {
    icon: `<text y="16" text-anchor="middle" font-size="48" fill="#6d4a92">6<tspan fill="#ff5fa2">÷</tspan>2</text>`,
    say: 'Sharing fairly! This is dividing.',
    run(c) {
      const SC = c.SC; SC.shareRight = SC.shareRight || 0;
      let lvl = level(SC.shareRight);
      if (K.learn.struggling('share') && lvl > 0) lvl--;
      let g, e;
      if (lvl === 0) { g = K.irand(2, 3); e = K.irand(1, 3); }
      else if (lvl === 1) { g = K.irand(2, 4); e = K.irand(2, 4); }
      else if (lvl === 2) { g = K.irand(2, 5); e = K.pick([2, 3, 4, 5, 5]); }
      else { g = K.irand(2, 5); e = K.irand(2, 6); }
      const redo = Math.random() < 0.35 && K.learn.tricky('share').map((f) => f.match(/^(\d+)d(\d+)$/)).filter(Boolean).find((m) => +m[2] <= 5 && +m[1] / +m[2] <= (lvl < 2 ? 4 : 6));
      if (redo) { g = +redo[2]; e = +redo[1] / g; }
      if (`${g * e}d${g}` === SC.lastShare) e = e <= 2 ? e + 1 : e - 1;
      const T = g * e;
      SC.lastShare = `${T}d${g}`;
      const [thing, icon] = K.pick([['cookie', A.icons.cookie], ['apple', A.icons.apple], ['star', A.icons.star], ['cupcake', A.icons.cupcake]]);
      const px = (i) => 345 + (i - (g - 1) / 2) * 94, PY = 322;
      const pile = (k) => { const cols = Math.min(10, T <= 12 ? 6 : 10), rows = Math.ceil(T / cols), r = Math.floor(k / cols), inRow = r === rows - 1 ? T - r * cols : cols; return [345 + ((k % cols) - (inRow - 1) / 2) * 40, 116 + r * 36]; };
      const onPlate = (i, n) => [px(i) + ((n % 3) - 1) * 26, PY - 26 - Math.floor(n / 3) * 24];
      const sentence = (q) => `<text x="850" y="228" text-anchor="middle" font-size="92" fill="#6d4a92">${T} <tspan fill="#ff5fa2">÷</tspan> ${g}${q === null ? '' : ` <tspan fill="#ff5fa2">=</tspan> <tspan fill="#5fc48a">${q}</tspan>`}</text>`;
      c.page.innerHTML = `<g class="pic"></g><g class="sent">${sentence(null)}</g>
        <text x="850" y="290" text-anchor="middle" font-size="42" fill="#a48bc4"><tspan fill="#6d4a92">${T}</tspan> shared by <tspan fill="#ff5fa2">${g}</tspan></text>
        <text class="adds" x="850" y="342" text-anchor="middle" font-size="36" fill="#c9b49a"></text>
        <text class="ask" x="822" y="390" text-anchor="middle" font-size="28" fill="#a48bc4">how many for each friend?</text>`;
      const pic = c.page.querySelector('.pic'), sentG = c.page.querySelector('.sent');
      let treats = [], dealt = 0, busy = false, drawn = false;
      const draw = () => {
        drawn = true;
        pic.innerHTML = Array.from({ length: g }, (_, i) => `<g transform="translate(${px(i)} ${PY})"><ellipse cy="0" rx="42" ry="13" fill="#fff" stroke="#c9a6ff" stroke-width="5"/><g transform="translate(0 36) scale(.4)">${A.icons.paw}</g></g>`).join('');
        treats = Array.from({ length: T }, (_, k) => { const [x, y] = pile(k); return K.g(`<g transform="scale(.42)">${icon}</g><circle r="20" fill="#fff" opacity="0"/>`, pic, { class: 'btn', transform: `translate(${x} ${y})` }); });
        treats.forEach((t) => K.tap(t, () => round(true)));
        dealt = 0;
      };
      // one round of sharing: one treat for every plate
      const round = async (talk) => {
        if (busy || dealt >= T) return false;
        busy = true;
        const n = dealt / g, movers = treats.slice(T - dealt - g, T - dealt).reverse();
        K.audio.sfx('whoosh');
        const from = movers.map((t) => { const m = t.transform.baseVal[0].matrix; return [m.e, m.f]; });
        await K.tween(420, (t) => movers.forEach((el, i) => { const [x1, y1] = onPlate(i, n); el.setAttribute('transform', `translate(${K.lerp(from[i][0], x1, t).toFixed(1)} ${(K.lerp(from[i][1], y1, t) - Math.sin(t * Math.PI) * 30).toFixed(1)})`); }), 'out');
        dealt += g;
        if (c.alive('share')) { const each = dealt / g; for (let i = 0; i < g; i++) K.fx.number(each, px(i), PY - 70 - Math.floor((each - 1) / 3) * 24, { say: false }); if (talk) K.voice.say(dealt >= T ? `${each} each, and none are left over. How many does each friend get?` : each === 1 ? 'One for each friend!' : `${each} each`, { force: false }); }
        busy = false;
        return true;
      };
      const shareAll = async () => {
        if (!drawn) draw();
        while (dealt < T && c.alive('share')) { while (busy) await K.wait(60); await round(false); await K.wait(260); }
        // count one plate out loud
        for (let n = 1; n <= e && c.alive('share'); n++) { K.fx.number(n, px(0), PY - 70 - Math.floor((n - 1) / 3) * 24, { say: true }); await K.wait(620); }
      };
      let peeked = false, sb = null;
      if (lvl === 3) sb = showBtn(c, () => { peeked = true; draw(); K.voice.say(`Tap the ${thing}s to share them out.`); });
      else draw();
      K.voice.say(lvl === 3 ? `${T} divided by ${g}. ${plural(T, thing)} shared by ${g} friends. How many does each friend get?`
        : `${plural(T, thing)}. ${g} friends share them fairly. Tap the ${thing}s to give one to each friend. How many does each friend get?`);
      let tries = 0;
      c.answers.dataset.done = '';
      pick3(e, [e + 1, e - 1, g, T - g, e + 2, T]).forEach((v, i) => c.card(300 + i * 300, 610, 220, 150, `<text y="34" text-anchor="middle" font-size="100" fill="#6d4a92">${v}</text>`, async (cd) => {
        if (c.answers.dataset.done) return;
        c.answers.dataset.done = '1';
        if (v === e) {
          green(cd);
          SC.shareRight++; K.save.write(); K.learn.record('share', `${T}d${g}`, tries === 0);
          if (sb && sb.isConnected) sb.remove();
          await shareAll();
          if (!c.alive('share')) return;
          sentG.innerHTML = sentence(e);
          c.page.querySelector('.adds').textContent = `${g} groups of ${e} make ${T}`;
          c.page.querySelector('.ask').textContent = '';
          win(tries === 0 ? (lvl === 3 && !peeked ? 5 : lvl >= 1 ? 4 : 3) : 1, 600, 420); K.emit('share');
          K.voice.say(`${T} shared by ${g} is ${e} each. ${T} divided by ${g} equals ${e}! ${lvl >= 1 ? `${g} groups of ${e} make ${T}.` : K.pick(['Fair sharing!', 'Everyone gets the same!'])}`);
          const up = { 5: 'Level up! Bigger piles to share.', 12: 'Level up! Sharing with more friends!', 22: 'Level up! Try it in your head. Tap show me if you want the plates.' }[SC.shareRight];
          if (up) K.wait(4600).then(() => { if (c.alive('share')) K.voice.say(up); });
          await K.wait(up ? 7400 : 5000);
          if (c.alive('share')) this.run(c);
        } else {
          tries++;
          K.audio.sfx('boing'); K.replay(cd.firstChild, 'shake', 600);
          K.voice.say(v === g && g !== e ? `${g} is how many friends there are. Let's share and count one plate!` : v === T ? `${T} is all of them. Each friend gets a fair share. Let's share them out!` : `Not ${v}. Let's share them out together!`);
          await K.wait(v === g || v === T ? 3600 : 1800);
          if (!c.alive('share')) return;
          if (sb && sb.isConnected) sb.remove();
          peeked = true;
          await shareAll();
          delete c.answers.dataset.done;
          K.voice.say('How many does each friend get?');
        }
      }));
    },
  };
})();
