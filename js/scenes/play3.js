/* Play (3): the rainbow path board game, jigsaw puzzles, the coloring book, story time (books and comics),
   cleaning the house, and the arcade (also what the toy phone opens). */
(function () {
  const A = K.art, I = A.icons, T = K.town, sh = K.shade;

  /* ---------- rainbow path (board game) ---------- */
  const DOTS = [[], [[0, 0]], [[-22, -22], [22, 22]], [[-24, -24], [0, 0], [24, 24]], [[-22, -22], [22, -22], [-22, 22], [22, 22]], [[-24, -24], [24, -24], [0, 0], [-24, 24], [24, 24]], [[-22, -26], [22, -26], [-22, 0], [22, 0], [-22, 26], [22, 26]]];
  const die = (n) => `<rect x="-50" y="-50" width="100" height="100" rx="22" fill="#fff" stroke="#b48cf2" stroke-width="6"/>${DOTS[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#6d4a92"/>`).join('')}`;
  K.scenes.boardgame = {
    noCare: true,
    enter(root) {
      const v = T.view(), tall = v.tall, S = K.save.data, N = 30, cols = tall ? 5 : 10, SQ = tall ? 190 : 100, X0 = 600 - ((cols - 1) / 2) * SQ, Y0 = tall ? v.bot - 515 : 640;
      const pos = (n) => { const i = n - 1, r = Math.floor(i / cols), c = i % cols; return { x: X0 + (r % 2 ? cols - 1 - c : c) * SQ, y: Y0 - r * SQ }; };
      const BOOST = { 6: 3, 13: 4, 21: 2 };
      T.bg(root, [[150, 0.14], [900, 0.2], [520, 0.08]].map(([x, f]) => `<g transform="translate(${x} ${v.Y(f)}) scale(${tall ? 1.6 : 0.9})" opacity=".7">${A.cloud(1)}</g>`).join(''), '#dff3ff');
      let html = '';
      for (let n = 1; n <= N; n++) {
        const p = pos(n), c = T.COL[(n - 1) % 7][1];
        html += `<g transform="translate(${p.x} ${p.y})"><rect x="${-SQ / 2 + 5}" y="${-SQ / 2 + 5}" width="${SQ - 10}" height="${SQ - 10}" rx="${SQ * 0.18}" fill="${sh(c, 0.5)}" stroke="${c}" stroke-width="${tall ? 7 : 4}"/>
          ${n === N ? `<g transform="scale(${SQ / 100})">${I.castle}</g>` : `<text y="${SQ * 0.15}" text-anchor="middle" font-size="${SQ * 0.42}" fill="${sh(c, -0.35)}" opacity=".75">${n}</text>`}
          ${BOOST[n] ? `<path d="${A.star(SQ * 0.14)}" transform="translate(${SQ * 0.28} ${-SQ * 0.28})" fill="#ffd166" stroke="#e6a52e" stroke-width="2"/>` : ''}</g>`;
      }
      K.g(html, root, { 'pointer-events': 'none' });
      const P = [S.cur].concat(S.looks.map((_, i) => i).filter((i) => i !== S.cur)).slice(0, 3), PC = ['#ff7fb2', '#6cb6ff', '#6fd08a'];
      const pawnG = K.g('', root, { 'pointer-events': 'none' }), pr = SQ * 0.3;
      const pawns = P.map((i, k) => K.g(`<g class="pw"><circle r="${pr}" fill="#fff" stroke="${PC[k]}" stroke-width="${tall ? 9 : 5}"/><g transform="scale(${(pr / 66).toFixed(3)})">${A.princessHead(S.looks[i])}</g></g>`, pawnG));
      const off = (k) => ({ x: (k - (P.length - 1) / 2) * SQ * 0.3, y: (k % 2 ? 1 : -1) * SQ * 0.12 });
      const at = P.map(() => 1);
      let turn = 0, busy = false;
      P.forEach((_, k) => { const p = pos(1), o = off(k); K.place(pawns[k], p.x + o.x, p.y + o.y); });
      T.back(root, v);
      const set = T.banner(root, v, 'Rainbow Path'), cap = T.caption(root, v);
      const dieB = K.g(`<g class="inner">${die(1)}</g>`, root, { class: 'btn', transform: `translate(600 ${tall ? v.bot - 240 : 748}) scale(${tall ? 1.7 : 0.7})` });
      const hop = async (k, to) => {
        while (at[k] < to) {
          const a = pos(at[k]), b = pos(at[k] + 1), o = off(k);
          await K.tween(240, (e) => K.place(pawns[k], K.lerp(a.x, b.x, e) + o.x, K.lerp(a.y, b.y, e) + o.y - Math.sin(e * Math.PI) * SQ * 0.35), 'linear');
          at[k]++; K.audio.sfx('pop');
        }
      };
      const ask = () => { busy = false; pawnG.appendChild(pawns[turn]); K.replay(pawns[turn].firstChild, 'pop', 500); cap(`${S.names[P[turn]]}'s turn. Tap the dice!`, { keep: true }); };
      const roll = async () => {
        if (busy) return; busy = true;
        const k = turn, nm = S.names[P[k]], d = K.irand(1, 6), a = at[k], to = Math.min(N, a + d);
        for (let i = 0; i < 7; i++) { dieB.firstChild.innerHTML = die(K.irand(1, 6)); K.audio.sfx('tap'); await K.wait(80); }
        dieB.firstChild.innerHTML = die(d); K.audio.sfx('count', d);
        if (to >= N) { set(`${a} + ${d}: the castle!`); cap(`${nm} rolled ${d}. That is enough to reach the castle!`); } else { set(`${a} + ${d} = ?`); cap(`${nm} rolled ${d}. What is ${a} plus ${d}?`); }
        await K.wait(1900);
        await hop(k, to);
        if (to >= N) { K.audio.sfx('fanfare'); K.fx.confetti(30, pos(N).x, pos(N).y); } else {
          set(`${a} + ${d} = ${to}`); K.fx.number(to, pos(to).x, pos(to).y - SQ * 0.8, { sayText: `${a} plus ${d} is ${to}` });
          if (BOOST[to]) { await K.wait(1700); const b = BOOST[to]; K.audio.sfx('sparkle'); set(`${to} + ${b} = ${to + b}`); cap(`A star square! Jump ahead ${b} more. ${to} plus ${b} is ${to + b}.`); await K.wait(700); await hop(k, to + b); }
        }
        await K.wait(1500);
        if (at.every((n) => n >= N)) {
          cap('Everyone made it to the castle! What a fun game.', { keep: true }); set('The end!'); K.fx.confetti(60, 600, v.top); T.daily('boardgame', 3, 600, v.M); dieB.remove();
          T.btn(root, v, 600, tall ? v.bot - 240 : 748, I.again, tall ? 'again' : '', () => K.go('boardgame'), { r: tall ? 80 : 40, fill: 'url(#gBtnMint)' }); return;
        }
        do { turn = (turn + 1) % P.length; } while (at[turn] >= N);
        ask();
      };
      K.tap(dieB, roll);
      ask();
      K.hintOnce('boardgame', 'The rainbow path game! Tap the dice to roll. Count the dots, and add them to the number you are on. Land on a star to jump ahead. Everyone gets to the castle!');
    },
  };

  /* ---------- jigsaw puzzles ---------- */
  const PZ = [
    ['castle', () => `<rect width="800" height="600" fill="#bfe6ff"/><circle cx="680" cy="100" r="60" fill="#ffe27f" stroke="#ffc94a" stroke-width="6"/><g transform="translate(150 110)">${A.cloud(1.3)}</g><g transform="translate(500 70)">${A.cloud(0.8)}</g>
      <ellipse cx="170" cy="640" rx="430" ry="200" fill="#9fdc9a"/><ellipse cx="660" cy="660" rx="430" ry="210" fill="#86cf8c"/><g transform="translate(400 330) scale(1.45) translate(-594 -305)">${A.castle()}</g>
      ${[[80, 520, '#ff7fb2'], [230, 560, '#ffd23f'], [600, 560, '#b48cf2'], [730, 510, '#ff9a4a']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${A.flowerHead(c, 24)}</g>`).join('')}`],
    ['unicorn', () => `<rect width="800" height="600" fill="#ffe9f4"/><g transform="translate(400 470)">${A.rainbow(370, 30, 0.95)}</g><rect y="460" width="800" height="140" fill="#a9e8b0"/><g transform="translate(120 130)">${A.cloud(1.1)}</g><g transform="translate(690 110)">${A.cloud(1)}</g>
      <g transform="translate(420 575) scale(1.3)">${A.unicorn(K.save.data.unicorn)}</g>${[[90, 540, '#ff7fb2'], [700, 550, '#6cb6ff'], [620, 500, '#ffd23f'], [180, 500, '#b48cf2']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${A.flowerHead(c, 22)}</g>`).join('')}`],
    ['ocean', () => `<rect width="800" height="600" fill="#59b7ea"/><rect y="280" width="800" height="320" fill="#2f86c8" opacity=".45"/><ellipse cx="400" cy="640" rx="600" ry="130" fill="#ffe2a8"/>
      ${[[60, 120, 14], [700, 80, 20], [420, 60, 10], [760, 330, 16], [40, 400, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".45"/>`).join('')}
      ${(T.SEA || []).slice(0, 6).map((it, i) => `<g transform="translate(${140 + (i % 3) * 260} ${180 + Math.floor(i / 3) * 230}) scale(${1.7 * (it.s || 1)})">${it.art}</g>`).join('')}`],
    ['pets', () => `<rect width="800" height="600" fill="#fff3c9"/><rect y="440" width="800" height="160" fill="#ffd6ea"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 92 - 10} 0 h84 l-42 70Z" fill="${T.COL[i % 7][1]}"/>`).join('')}
      ${[[120, 250, '#ff7fb2'], [400, 200, '#6cb6ff'], [680, 250, '#ffd23f']].map(([x, y, c]) => `<path d="M${x} ${y + 60} q14 60 0 130" stroke="#8a7aa0" stroke-width="3" fill="none"/><ellipse cx="${x}" cy="${y}" rx="52" ry="62" fill="${c}"/><ellipse cx="${x - 18}" cy="${y - 22}" rx="12" ry="18" fill="#fff" opacity=".5"/>`).join('')}
      ${[['cat', '#ffb36b'], ['dog', '#b8855a'], ['bunny', '#ffffff'], ['hamster', '#f4c98a'], ['duckling', '#ffe27f']].map(([t, c], i) => `<g transform="translate(${100 + i * 150} ${530 - (i % 2) * 40}) scale(1.5)">${A.pet(t, c)}</g>`).join('')}`],
  ];
  const GRID = [[3, 2], [3, 3], [4, 3], [4, 4]];
  K.scenes.puzzle = {
    enter(root) {
      const v = T.view(), tall = v.tall, PS = T.state('puzzle', { lvl: 0, pic: 0, made: 0 });
      const BW = tall ? 1000 : 560, BH = BW * 0.75, BX = tall ? 100 : 130, BY = tall ? v.top + 400 : 262;
      const [cols, rows] = GRID[(PS.lvl || 0) % GRID.length], pw = BW / cols, ph = BH / rows, [name, draw] = PZ[(PS.pic || 0) % PZ.length], total = cols * rows, rx = tall ? 16 : 9;
      T.bg(root, '', '#efe6ff');
      let cells = '';
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells += `<rect x="${BX + c * pw}" y="${BY + r * ph}" width="${pw}" height="${ph}" rx="${rx}" fill="none" stroke="#cdb8ee" stroke-width="3" stroke-dasharray="10 8"/>`;
      K.g(`<defs><clipPath id="pzc"><rect width="${pw}" height="${ph}" rx="${rx}"/></clipPath><clipPath id="pzw"><rect width="800" height="600"/></clipPath><g id="pzPic" transform="scale(${BW / 800})"><g clip-path="url(#pzw)">${draw()}</g></g></defs>
        <rect x="${BX - 14}" y="${BY - 14}" width="${BW + 28}" height="${BH + 28}" rx="24" fill="#fff" stroke="#b48cf2" stroke-width="8"/><clipPath id="pzb"><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="14"/></clipPath><g clip-path="url(#pzb)"><use href="#pzPic" x="${BX}" y="${BY}" opacity=".16"/></g>${cells}`, root, { 'pointer-events': 'none' });
      const placedG = K.g('', root, { 'pointer-events': 'none' }), looseG = K.g('', root);
      T.back(root, v);
      const set = T.banner(root, v, `0 of ${total} pieces`), cap = T.caption(root, v);
      // loose pieces wait in a tray, drawn smaller so they all fit; a piece grows to full size while it is held
      const trX = tall ? BX : 730, trY = tall ? BY + BH + 50 : 262, trW = tall ? BW : 430, trH = (tall ? v.bot - 330 : 650) - trY, lift = tall ? 70 : 30;
      let tc = 1, LS = 0;
      for (let c = 1; c <= total; c++) { const k = Math.min(trW / (c * pw), trH / (Math.ceil(total / c) * ph)) * 0.9; if (k > LS) { LS = k; tc = c; } }
      LS = Math.min(LS, 0.9);
      const slots = K.shuffle(Array.from({ length: total }, (_, i) => i)), tr = Math.ceil(total / tc);
      let left = total;
      const win = () => {
        PS.made = (PS.made || 0) + 1; K.save.write(); K.audio.sfx('fanfare'); K.fx.confetti(60, 600, v.top);
        cap(`You made the ${name} puzzle! ${rows} rows of ${cols} pieces. ${rows} times ${cols} is ${total}.`, { keep: true }); T.daily('puzzle', 3, 600, v.M);
      };
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const sl = slots[r * cols + c], pc = { hx: BX + c * pw, hy: BY + r * ph, ok: false };
        pc.x = trX + ((sl % tc) + 0.5) * (trW / tc) - (pw * LS) / 2; pc.y = trY + (Math.floor(sl / tc) + 0.5) * (trH / tr) - (ph * LS) / 2;
        const el = K.g(`<g clip-path="url(#pzc)"><use href="#pzPic" x="${-c * pw}" y="${-r * ph}"/></g><rect width="${pw}" height="${ph}" rx="${rx}" fill="none" stroke="#fff" stroke-width="${tall ? 7 : 4}"/><rect width="${pw}" height="${ph}" rx="${rx}" fill="none" stroke="#8a66d0" stroke-width="2"/>`, looseG);
        K.place(el, pc.x, pc.y, LS);
        const hold = (p) => { pc.x = p.x - pw / 2; pc.y = p.y - ph / 2 - lift; K.place(el, pc.x, pc.y, 1); };
        K.drag(el, {
          start: (p) => { if (pc.ok) return false; looseG.appendChild(el); K.audio.sfx('tap'); hold(p); },
          move: (p) => hold(p),
          end: () => {
            if (pc.ok) return;
            if (K.dist(pc.x, pc.y, pc.hx, pc.hy) > pw * 0.42) { pc.x += (pw * (1 - LS)) / 2; pc.y += (ph * (1 - LS)) / 2; K.place(el, pc.x, pc.y, LS); return; }
            pc.ok = true; K.place(el, pc.hx, pc.hy, 1); placedG.appendChild(el); K.audio.sfx('clink'); K.fx.sparkle(pc.hx + pw / 2, pc.hy + ph / 2, { n: 8, spread: 60 });
            left--; set(`${total - left} of ${total} pieces`); if (!left) win();
          },
        });
      }
      T.bar(root, v, [
        [`<text y="18" text-anchor="middle" font-size="50" fill="#6d4a92">${GRID[((PS.lvl || 0) + 1) % GRID.length][0] * GRID[((PS.lvl || 0) + 1) % GRID.length][1]}</text>`, 'pieces', () => { PS.lvl = ((PS.lvl || 0) + 1) % GRID.length; K.save.write(); K.go('puzzle'); }, 'url(#gBtnLilac)'],
        [I.arrowR, 'new picture', () => { PS.pic = ((PS.pic || 0) + 1) % PZ.length; K.save.write(); K.go('puzzle'); }, 'url(#gBtnMint)'],
      ], tall ? {} : { x: 945, y: 712, words: true });
      cap(`A ${name} puzzle with ${total} pieces. Drag each piece to where it belongs.`);
      K.hintOnce('puzzle', 'Puzzle time! Drag each piece onto the board. Look at the picture to see where it fits. The number button gives you more pieces.');
    },
  };

  /* ---------- coloring book ---------- */
  const ring = (i) => { const R = 280 - i * 36, r = R - 36; return ['p', `M${-R} 120 A${R} ${R} 0 0 1 ${R} 120 H${r} A${r} ${r} 0 0 0 ${-r} 120Z`]; };
  const CB = [
    ['butterfly', [['p', 'M0 -20 C-80 -260 -300 -220 -270 -60 C-260 0 -120 10 0 0Z'], ['p', 'M0 -20 C80 -260 300 -220 270 -60 C260 0 120 10 0 0Z'], ['p', 'M0 0 C-120 0 -250 40 -210 160 C-180 250 -40 200 0 40Z'], ['p', 'M0 0 C120 0 250 40 210 160 C180 250 40 200 0 40Z'],
      ['c', -170, -110, 46], ['c', 170, -110, 46], ['c', -120, 110, 34], ['c', 120, 110, 34], ['e', 0, 10, 26, 130], ['c', 0, -140, 34]], '<path d="M-10 -170 Q-40 -250 -76 -236 M10 -170 Q40 -250 76 -236"/><circle cx="-11" cy="-146" r="3"/><circle cx="11" cy="-146" r="3"/>'],
    ['flower', [['c', 220, -230, 48], ['r', -12, 0, 24, 220, 10], ['p', 'M0 150 C-120 60 -170 130 -160 170 C-100 195 -30 175 0 150Z'], ['p', 'M0 150 C120 60 170 130 160 170 C100 195 30 175 0 150Z'], ['p', 'M-110 200 H110 L86 290 H-86Z']]
      .concat([0, 1, 2, 3, 4, 5].map((i) => ['e', Math.round(92 * Math.cos((i * Math.PI) / 3)), Math.round(-80 + 92 * Math.sin((i * Math.PI) / 3)), 62, 40, i * 60])).concat([['c', 0, -80, 50]]), '<path d="M-110 232 H110"/>'],
    ['castle', [['r', -300, 220, 600, 80, 0], ['r', -130, -20, 260, 240, 0], ['r', -230, -100, 100, 320, 0], ['r', 130, -100, 100, 320, 0], ['p', 'M-250 -100 L-180 -230 L-110 -100Z'], ['p', 'M110 -100 L180 -230 L250 -100Z'], ['p', 'M-90 -20 L0 -150 L90 -20Z'],
      ['p', 'M-44 220 V120 A44 44 0 0 1 44 120 V220Z'], ['r', -200, -40, 40, 60, 20], ['r', 160, -40, 40, 60, 20], ['c', 0, 50, 30], ['p', 'M0 -150 V-250 L70 -225 L0 -200Z']], '<path d="M0 -150 V-250"/>'],
    ['rainbow', [0, 1, 2, 3, 4, 5].map(ring).concat([['e', -200, 150, 110, 60], ['e', 200, 150, 110, 60], ['s', -230, -230, 40], ['s', 230, -230, 40], ['s', 0, -262, 30]]), ''],
    ['fish', [['p', 'M-150 0 L-280 -110 Q-240 0 -280 110Z'], ['p', 'M-50 -100 Q20 -230 110 -90Z'], ['p', 'M-20 104 Q20 190 80 96Z'], ['e', 20, 0, 190, 120], ['e', -60, 0, 28, 100], ['e', 30, 0, 28, 110], ['c', 140, -30, 28], ['c', 240, -160, 26], ['c', 272, -232, 18]],
      '<circle cx="146" cy="-28" r="9" fill="#5a4a6a"/><path d="M150 36 Q176 50 196 30"/>'],
    ['Christmas tree', [['r', -30, 190, 60, 80, 0], ['p', 'M-220 200 L0 -40 L220 200Z'], ['p', 'M-170 70 L0 -150 L170 70Z'], ['p', 'M-120 -50 L0 -230 L120 -50Z'], ['s', 0, -250, 46], ['c', -90, 140, 24], ['c', 70, 150, 24], ['c', -10, 110, 22], ['c', -60, 10, 20], ['c', 60, 20, 20], ['c', 0, -100, 18],
      ['r', -290, 200, 90, 70, 6], ['r', 210, 190, 80, 80, 6]], '<path d="M-245 200 V270 M-290 235 H-200 M250 190 V270 M210 230 H290"/>'],
  ];
  const shp = (s, fill, k) => {
    const at = `data-k="${k}" fill="${fill}" stroke="#5a4a6a" stroke-width="5" stroke-linejoin="round"`;
    if (s[0] === 'c') return `<circle cx="${s[1]}" cy="${s[2]}" r="${s[3]}" ${at}/>`;
    if (s[0] === 'e') return `<ellipse cx="${s[1]}" cy="${s[2]}" rx="${s[3]}" ry="${s[4]}" transform="rotate(${s[5] || 0} ${s[1]} ${s[2]})" ${at}/>`;
    if (s[0] === 'r') return `<rect x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="${s[5] || 0}" ${at}/>`;
    if (s[0] === 's') return `<path d="${A.star(s[3])}" transform="translate(${s[1]} ${s[2]})" ${at}/>`;
    return `<path d="${s[1]}" ${at}/>`;
  };
  const MORE = [['brown', '#b07a4a'], ['black', '#4a3f5a'], ['gray', '#c9d1de'], ['teal', '#4fd1c5'], ['sky blue', '#bfe6ff'], ['peach', '#ffd6b8'], ['lime', '#c6f06a'], ['magenta', '#e052c8']];
  K.scenes.coloring = {
    enter(root) {
      const v = T.view(), tall = v.tall, CS = T.state('coloring', { page: 0, fills: {} });
      if (!CS.fills || typeof CS.fills !== 'object') CS.fills = {};
      const sc = tall ? 1.7 : 0.7, cx = tall ? 600 : 400, cy = tall ? v.top + 920 : 484;
      T.bg(root, `<rect x="${cx - 320 * sc}" y="${cy - 320 * sc}" width="${640 * sc}" height="${640 * sc}" rx="${30 * sc}" fill="#fff" stroke="#ffc2e2" stroke-width="8"/>`, '#fff3e0');
      const pageG = K.g('', root, { transform: `translate(${cx} ${cy}) scale(${sc})` });
      T.back(root, v);
      const set = T.banner(root, v, ''), cap = T.caption(root, v);
      let col = T.COL[0][1], told = false, sure = 0;
      const crayon = K.g('', root, { 'pointer-events': 'none' });
      K.place(crayon, tall ? 1085 : 800, tall ? v.top + 470 : 600, tall ? 1.5 : 0.9);
      const showCol = () => { crayon.innerHTML = `<g transform="rotate(35)"><rect x="-16" y="-70" width="32" height="110" rx="6" fill="${col}" stroke="${sh(col, -0.3)}" stroke-width="4"/><path d="M-16 40 L0 78 L16 40Z" fill="${col}" stroke="${sh(col, -0.3)}" stroke-width="4" stroke-linejoin="round"/><rect x="-16" y="-40" width="32" height="14" fill="#fff" opacity=".5"/></g>`; };
      const pg = () => ((CS.page || 0) % CB.length + CB.length) % CB.length;
      const draw = () => { const [name, shapes, decor] = CB[pg()], f = CS.fills[pg()] || {}; pageG.innerHTML = shapes.map((s, k) => shp(s, f[k] || '#ffffff', k)).join('') + `<g pointer-events="none" fill="none" stroke="#5a4a6a" stroke-width="5" stroke-linecap="round">${decor || ''}</g>`; set(name); told = false; sure = 0; };
      K.tap(pageG, (p, e) => {
        const t = e && e.target, k = t && t.getAttribute ? t.getAttribute('data-k') : null; if (k === null) return;
        t.setAttribute('fill', col); const f = (CS.fills[pg()] = CS.fills[pg()] || {}); f[k] = col; K.save.write(); K.audio.sfx('brush');
        if (!told && Object.keys(f).length >= CB[pg()][1].length) { told = true; K.audio.sfx('sparkle'); cap('What a beautiful picture! Every part is colored in.'); T.daily('coloring', 3, 600, v.M); }
      });
      const pick = (c) => { col = c; showCol(); };
      T.swatches(root, v, tall ? v.bot - 520 : 340, pick, tall ? { r: 50, gap: 136 } : { x: 950, r: 25, gap: 57 });
      T.swatches(root, v, tall ? v.bot - 390 : 420, pick, Object.assign({ colors: MORE }, tall ? { r: 50, gap: 136 } : { x: 950, r: 25, gap: 57 }));
      T.bar(root, v, [
        [I.arrowL, 'back', () => { CS.page = (pg() + CB.length - 1) % CB.length; K.save.write(); K.audio.sfx('swoosh'); draw(); }, 'url(#gBtnLilac)'],
        [I.arrowR, 'next', () => { CS.page = (pg() + 1) % CB.length; K.save.write(); K.audio.sfx('swoosh'); draw(); }, 'url(#gBtnLilac)'],
        [I.again, 'erase', () => { if (performance.now() - sure > 4000) { sure = performance.now(); cap('Tap erase again to make this page white.'); return; } delete CS.fills[pg()]; K.save.write(); K.audio.sfx('whoosh'); draw(); }, 'url(#gBtnMint)'],
      ], tall ? {} : { x: 950, y: 712, words: true });
      showCol(); draw();
      K.hintOnce('coloring', 'The coloring book! Tap a color, then tap a part of the picture to fill it in. The arrows turn the page. Your pictures are saved.');
    },
  };

  /* ---------- story time: books and comics ---------- */
  const wrap = (text, maxC) => { const lines = ['']; text.split(' ').forEach((w) => { const l = lines.length - 1; if (lines[l] && (lines[l] + ' ' + w).length > maxC) lines.push(w); else lines[l] = (lines[l] + ' ' + w).trim(); }); return lines; };
  const nite = `<rect width="800" height="460" fill="#2c2a5e"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${(i * 197) % 800}" cy="${((i * 83) % 250) + 12}" r="${2 + (i % 3)}" fill="#fff"/>`).join('')}`;
  const sky = (c) => `<rect width="800" height="460" fill="${c || '#cfeeff'}"/>`;
  const grass = (c) => `<rect y="370" width="800" height="90" fill="${c || '#8fdc9a'}"/>`;
  const at = (x, y, s, art, rot) => `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s})">${art}</g>`;
  const starGuy = (x, y, s, sad) => at(x, y, s, `<circle r="80" fill="url(#gGlow)"/><path d="${A.star(50)}" fill="#ffe27f" stroke="#e6a52e" stroke-width="4" stroke-linejoin="round"/><circle cx="-12" cy="-4" r="5" fill="#3a2a44"/><circle cx="12" cy="-4" r="5" fill="#3a2a44"/><path d="${sad ? 'M-10 16 Q0 8 10 16' : 'M-10 10 Q0 20 10 10'}" stroke="#3a2a44" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  const cake = (x, y, s) => at(x, y, s || 1, `<path d="M-22 0 H22 L16 30 H-16Z" fill="#ffd166" stroke="#e6a52e" stroke-width="3"/><circle cy="-8" r="24" fill="#ff9ec7" stroke="#e070a0" stroke-width="3"/><circle cy="-34" r="8" fill="#ff5a6e"/>`);
  const boom = (x, y, text, c) => `<g transform="translate(${x} ${y}) rotate(-8)"><path d="${A.star(96)}" fill="${c}" stroke="#3a2a44" stroke-width="5" stroke-linejoin="round"/><text y="14" text-anchor="middle" font-size="38" fill="#3a2a44">${text}</text></g>`;
  const BOOKS = (S) => {
    const girl = (i, x, y, s) => at(x, y, s, A.princess(S.looks[(S.cur + i) % S.looks.length])), uni = (x, y, s, rot) => at(x, y, s, A.unicorn(S.unicorn), rot);
    const drg = (x, y, s) => at(x, y, s, A.pet('dragon', '#7fd8a8')), cat = (x, y, s) => at(x, y, s, A.pet('cat', '#ffb36b')), castle = (x, y, s) => at(x, y, s, `<g transform="translate(-594 -460)">${A.castle()}</g>`);
    const hearts = (x, y) => [0, 1, 2].map((i) => `<path d="${A.heart(2.2)}" transform="translate(${x + i * 50} ${y - (i % 2) * 30})" fill="#ff7fb2"/>`).join('');
    return [
      { title: 'The Lost Little Star', color: '#6a7bf0', pages: [
        ['One night, a little star fell out of the sky. It landed in the castle garden.', nite + grass('#3f7a5a') + `<path d="M640 30 Q560 110 500 220" stroke="#fff6b0" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round" fill="none"/>` + starGuy(480, 260, 1.2) + at(160, 400, 2.4, A.bush('#5fa878')) + at(690, 410, 2, A.bush('#4f9a6e'))],
        ['Sparkle the unicorn found the star under a bush. The star was cold and sad.', nite + grass('#3f7a5a') + uni(240, 440, 0.95) + starGuy(590, 360, 0.9, true) + at(600, 330, 2.6, A.bush('#5fa878'))],
        ['The princesses wrapped the star in a warm blanket. They gave it a cup of moon milk.', sky('#ffe9f4') + grass('#f0d2b4') + girl(0, 180, 440, 1.15) + girl(1, 630, 440, 1.15) + starGuy(405, 300, 1.1) + `<path d="M330 330 Q405 420 480 330 L470 400 Q405 430 340 400Z" fill="#9fd2ff" stroke="#5aa7d8" stroke-width="4"/><rect x="500" y="380" width="44" height="40" rx="8" fill="#fff" stroke="#b48cf2" stroke-width="4"/>`],
        ['Sparkle flew up, up, up, with the little star riding on her back.', nite + at(140, 380, 1.4, A.cloud(1)) + at(660, 300, 1.2, A.cloud(1)) + uni(400, 400, 0.95, -16) + starGuy(330, 120, 0.8)],
        ['Now the little star shines right above the castle. Every night it twinkles to say thank you.', nite + grass('#3f7a5a') + castle(400, 440, 0.95) + starGuy(400, 70, 1.2)],
      ], q: ['Where did the little star land?', ['in the garden', 'in the kitchen', 'in the ocean'], 0] },
      { title: 'The Dragon Who Loved Cupcakes', color: '#3fae78', pages: [
        ['A small green dragon lived on a hill. He was not scary. He was just hungry!', sky() + `<ellipse cx="400" cy="520" rx="460" ry="220" fill="#8fdc9a"/>` + at(650, 100, 1, A.sun ? `<circle r="50" fill="#ffe27f"/>` : '') + drg(400, 330, 2.6)],
        ['One day he smelled cupcakes baking in the castle. Sniff, sniff, sniff!', sky() + grass() + castle(590, 420, 0.8) + drg(150, 430, 2.2) + `<path d="M300 300 q20 -20 40 0 t40 0 t40 0 M300 340 q20 -20 40 0 t40 0" stroke="#ff9ec7" stroke-width="7" fill="none" stroke-linecap="round"/>` + cake(340, 250, 1.3)],
        ['He knocked on the big door. Knock, knock. "May I please have one?" he asked.', sky('#ffd6ea') + grass('#e9c9a8') + `<path d="M430 440 V170 A120 120 0 0 1 670 170 V440Z" fill="#b07a4a" stroke="#7a5230" stroke-width="8"/><circle cx="640" cy="310" r="12" fill="#ffd166"/><path d="M550 60 V440" stroke="#7a5230" stroke-width="6"/>` + drg(230, 440, 2.6) + boom(150, 110, 'KNOCK', '#ffd166')],
        ['The princesses shared six cupcakes. Three for the dragon, and three for them.', sky('#fff3c9') + `<rect x="120" y="330" width="560" height="26" rx="10" fill="#c99a72"/><rect x="160" y="356" width="20" height="104" fill="#a87e5a"/><rect x="620" y="356" width="20" height="104" fill="#a87e5a"/>` + [0, 1, 2].map((i) => cake(190 + i * 70, 300, 1.2)).join('') + [0, 1, 2].map((i) => cake(470 + i * 70, 300, 1.2)).join('') + drg(80, 450, 1.7) + girl(0, 730, 455, 0.8)],
        ['Then the dragon toasted marshmallows for everyone. Now they are best friends.', nite + grass('#3f7a5a') + `<path d="M400 420 Q360 360 400 300 Q410 350 430 330 Q460 380 430 420Z" fill="#ff9a4a" stroke="#ffd23f" stroke-width="6"/><path d="M360 430 H470" stroke="#7a5230" stroke-width="14" stroke-linecap="round"/>` + drg(190, 440, 2.2) + girl(0, 580, 445, 0.95) + girl(1, 710, 445, 0.95) + hearts(350, 150)],
      ], q: ['How many cupcakes did the dragon get?', ['three', 'six', 'one'], 0] },
      { title: 'Sparkle Has the Hiccups', color: '#ff7fb2', comic: true, pages: [
        ['Sparkle says: Hic! The princess says: Oh no. You have the hiccups!', sky() + grass() + uni(240, 440, 0.95) + girl(0, 620, 445, 1.1) + boom(330, 100, 'HIC!', '#ffd166')],
        ['The princess says: Try holding your breath. Sparkle says: Hic! Hic! It did not work.', sky('#ffe9f4') + grass() + uni(240, 440, 0.95) + girl(0, 620, 445, 1.1) + boom(300, 90, 'HIC!', '#ffd166') + boom(470, 150, 'HIC!', '#ffb38a')],
        ['The kitty jumps out and says: BOO! Sparkle says: Eek!', sky() + grass() + uni(220, 440, 0.95) + at(640, 420, 2.6, A.bush('#6fba88')) + cat(600, 300, 2.2) + boom(560, 110, 'BOO!', '#c9a6ff')],
        ['Sparkle says: My hiccups are gone! Thank you, kitty. A surprise was the cure.', sky('#fff3c9') + grass() + uni(260, 440, 0.95) + cat(590, 440, 2.4) + hearts(360, 130)],
      ], q: ['Who made the hiccups go away?', ['the kitty', 'the King', 'a frog'], 0] },
      { title: 'The Giant Bubble', color: '#4aa8e0', comic: true, pages: [
        ['Let us blow the biggest bubble in the whole world!', sky() + grass() + girl(0, 250, 445, 1.1) + girl(1, 560, 445, 1.1) + `<circle cx="405" cy="230" r="40" fill="#fff" opacity=".5" stroke="#9fd2ff" stroke-width="5"/>`],
        ['Puff, puff, puff. It is getting bigger, and bigger, and bigger!', sky() + grass() + girl(0, 130, 445, 1) + girl(1, 690, 445, 1) + `<circle cx="405" cy="220" r="170" fill="#fff" opacity=".45" stroke="#9fd2ff" stroke-width="7"/><ellipse cx="330" cy="130" rx="40" ry="22" fill="#fff" opacity=".7" transform="rotate(-30 330 130)"/>` + boom(690, 90, 'PUFF', '#a6eec0')],
        ['Uh oh. The bubble picked us up. We are floating over the castle!', sky('#bfe6ff') + castle(400, 470, 0.55) + girl(0, 340, 300, 0.75) + girl(1, 460, 300, 0.75) + `<circle cx="400" cy="200" r="180" fill="#fff" opacity=".4" stroke="#9fd2ff" stroke-width="7"/>` + at(120, 120, 1.1, A.cloud(1)) + at(690, 330, 1, A.cloud(1))],
        ['POP! Down we float, onto a soft cloud. That was the best ride ever.', sky('#bfe6ff') + boom(400, 110, 'POP!', '#ff9ec7') + girl(0, 320, 380, 0.9) + girl(1, 480, 380, 0.9) + at(400, 400, 3.2, A.cloud(1))],
      ], q: ['What carried the princesses up into the sky?', ['a bubble', 'a kite', 'a bird'], 0] },
    ];
  };
  const EAR = `<path d="M-26 -12 H-6 L18 -30 V30 L-6 12 H-26Z" fill="#fff" stroke="#6d4a92" stroke-width="5" stroke-linejoin="round"/><path d="M28 -14 Q38 0 28 14" stroke="#6d4a92" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  K.scenes.reading = {
    noCare: true,
    enter(root) {
      const v = T.view(), tall = v.tall, S = K.save.data, RD = T.state('reading', { done: {} }), books = BOOKS(S), friend = (S.cur + 1) % S.looks.length;
      if (!RD.done || typeof RD.done !== 'object') RD.done = {};
      T.bg(root, `<rect x="-900" y="${v.Y(0.8)}" width="3000" height="2000" fill="#e6c9a0"/>`, '#f7ecd9');
      const pg = K.g('', root);
      T.back(root, v);
      const set = T.banner(root, v, 'Story time'), cap = T.caption(root, v);
      let b = -1, p = 0, bar = [];
      const clearBar = () => { bar.forEach((x) => x.remove()); bar = []; };
      const menu = () => {
        b = -1; clearBar(); set('Story time'); pg.innerHTML = ''; cap('Pick a book. We take turns reading the pages.', { keep: true });
        books.forEach((bk, k) => {
          const x = tall ? 330 + (k % 2) * 540 : 195 + k * 270, y = tall ? v.top + 720 + Math.floor(k / 2) * 660 : 490, lines = wrap(bk.title, 11);
          const el = K.g(`<g class="inner"><rect x="-140" y="-190" width="280" height="380" rx="16" fill="${bk.color}" stroke="${sh(bk.color, -0.3)}" stroke-width="8"/><rect x="-140" y="-190" width="30" height="380" rx="8" fill="${sh(bk.color, -0.2)}"/>
            ${lines.map((l, i) => `<text x="14" y="${-90 + i * 52}" text-anchor="middle" font-size="42" fill="#fff">${l}</text>`).join('')}
            <g transform="translate(14 130)">${A.label(bk.comic ? 'comic' : 'story', 26)}</g>${RD.done[k] ? `<path d="${A.star(30)}" transform="translate(104 -150)" fill="#ffd166" stroke="#e6a52e" stroke-width="3"/>` : ''}</g>`, pg, { class: 'btn', transform: `translate(${x} ${y}) scale(${tall ? 1.5 : 0.8})` });
          K.tap(el, () => { b = k; p = 0; show(); });
        });
      };
      const show = () => {
        const bk = books[b], [text, pic] = bk.pages[p], mine = p % 2 === 0, who = mine ? S.cur : friend, nm = S.names[who], n = bk.pages.length;
        clearBar(); cap(''); set(`${nm} reads`);
        const ps = tall ? 1.3 : 0.66, px = tall ? 80 : 60, py = tall ? v.top + 430 : 272, size = tall ? 60 : 31, lh = size * 1.36, lines = wrap(text, tall ? 34 : 33), tx = tall ? 600 : 870, ty = tall ? py + 470 * ps + 120 : 330;
        const hx = 600 - (nm.length + 6) * (tall ? 12.6 : 8.3) - (tall ? 90 : 56);
        pg.innerHTML = `<defs><clipPath id="rdc"><rect width="800" height="460" rx="${bk.comic ? 4 : 22}"/></clipPath></defs>
          <g transform="translate(${hx} ${tall ? v.top + 66 : 108}) scale(${tall ? 0.62 : 0.4})">${A.princessHead(S.looks[who])}</g>
          <g transform="translate(${px} ${py}) scale(${ps})"><rect x="-10" y="-10" width="820" height="480" rx="${bk.comic ? 6 : 28}" fill="#fff" stroke="${bk.comic ? '#3a2a44' : '#e6c9a0'}" stroke-width="${bk.comic ? 12 : 8}"/><g clip-path="url(#rdc)">${pic}</g></g>
          ${lines.map((l, i) => `<text x="${tx}" y="${ty + i * lh}" text-anchor="middle" font-size="${size}" fill="#4a3566">${l.split(' ').map((w) => `<tspan class="wd">${w}</tspan>`).join(' ')}</text>`).join('')}
          <text x="${tx}" y="${ty + lines.length * lh + (tall ? 10 : 4)}" text-anchor="middle" font-size="${size * 0.5}" fill="#a890c0">page ${p + 1} of ${n}</text>`;
        pg.querySelectorAll('.wd').forEach((t) => K.tap(t, () => { K.voice.say(t.textContent.replace(/[^A-Za-z']/g, '')); t.setAttribute('fill', '#e0508a'); }));
        bar = T.bar(root, v, [
          [I.arrowL, 'back', () => { K.audio.sfx('swoosh'); if (p > 0) { p--; show(); } else menu(); }, 'url(#gBtnLilac)'],
          [EAR, 'hear it', () => K.voice.say(text), 'url(#gBtnMint)'],
          [I.arrowR, p === n - 1 ? 'the end' : 'next', () => { K.audio.sfx('swoosh'); p++; if (p < n) show(); else quiz(); }, 'url(#gBtnGold)'],
        ], tall ? {} : { x: 870, y: 712, words: true });
        if (!mine) K.voice.say(text); else if (p === 0) cap(`${nm}, you read first! Tap a word if you need help.`, { ms: 3200 });
      };
      const quiz = () => {
        const bk = books[b], [q, ans, right] = bk.q, order = K.shuffle(ans.map((_, i) => i));
        clearBar(); set('The end'); pg.innerHTML = ''; cap(q, { keep: true });
        order.forEach((ai, k) => {
          const x = tall ? 600 : 600 + (k - 1) * 340, y = tall ? v.top + 760 + k * 280 : 480;
          const el = K.g(`<g class="inner"><rect x="-160" y="-52" width="320" height="104" rx="42" fill="#fff" stroke="#b48cf2" stroke-width="6"/><text y="14" text-anchor="middle" font-size="40" fill="#6d4a92">${ans[ai]}</text></g>`, pg, { class: 'btn', transform: `translate(${x} ${y}) scale(${tall ? 1.8 : 0.95})` });
          K.tap(el, () => {
            if (b < 0) return;
            if (ai !== right) { K.audio.sfx('boing'); K.replay(el.firstChild, 'pop', 400); cap('Hmm. Think about the story, and try again.', { keep: true }); return; }
            RD.done[b] = 1; K.save.write(); K.audio.sfx('fanfare'); K.fx.confetti(50, 600, v.top); cap(`Yes! ${ans[right]}. You are a wonderful reader.`, { keep: true }); T.daily('reading', 3, 600, v.M);
            pg.innerHTML = ''; b = -1; bar = T.bar(root, v, [[I.book, 'more books', menu, 'url(#gBtnGold)']]);
          });
        });
      };
      menu();
      K.hintOnce('reading', 'Story time! Pick a book. You read one page, then your friend reads the next page. Tap any word to hear it. At the end there is a question about the story.');
    },
  };

  /* ---------- cleaning the house ---------- */
  const pic = (icon, s) => `<g transform="scale(${s || 1.1})">${icon}</g>`;
  const LOST = [
    { word: 'sock', facts: ['Socks come in pairs. A pair means two that match.'], art: `<path d="M-14 -44 H18 V6 Q40 14 40 30 Q40 44 22 44 H-6 Q-18 44 -16 26Z" fill="#ff9ec7" stroke="#e070a0" stroke-width="4" stroke-linejoin="round"/><path d="M-14 -30 H18" stroke="#fff" stroke-width="6"/>` },
    { word: 'teddy bear', facts: ['Teddy was hiding under the dust! Toys live in the toy box.'], art: pic(I.teddy) },
    { word: 'crown', facts: ['A crown belongs on a shelf. Or on a head!'], art: pic(I.crown) },
    { word: 'key', facts: ['A key opens a lock. Keys go on the key hook.'], art: `<circle cx="-22" cy="0" r="18" fill="none" stroke="#e6a52e" stroke-width="9"/><path d="M-4 0 H40 M24 0 V16 M38 0 V12" stroke="#e6a52e" stroke-width="9" stroke-linecap="round"/>` },
    { word: 'coin', facts: ['A coin! Coins go in the piggy bank. Saving means keeping some for later.'], art: `<circle r="30" fill="#ffd166" stroke="#e6a52e" stroke-width="5"/><text y="12" text-anchor="middle" font-size="34" fill="#b07a1e">1</text>` },
    { word: 'spoon', facts: ['A spoon belongs in the kitchen drawer.'], art: `<ellipse cx="0" cy="-26" rx="16" ry="22" fill="#dfe8f5" stroke="#9aa8c0" stroke-width="4"/><rect x="-5" y="-6" width="10" height="52" rx="5" fill="#dfe8f5" stroke="#9aa8c0" stroke-width="4"/>` },
    { word: 'button', facts: ['A button fell off a coat. This one has four holes.'], art: `<circle r="28" fill="#6cb6ff" stroke="#3f86d0" stroke-width="5"/>${[[-9, -9], [9, -9], [-9, 9], [9, 9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff"/>`).join('')}` },
    { word: 'book', facts: ['Books go back on the book shelf, standing up tall.'], art: pic(I.book) },
    { word: 'ball', facts: ['The ball rolled under the sofa. Balls roll because they are round.'], art: pic(I.ball) },
    { word: 'shoe', facts: ['One shoe! Where is the other one? Shoes come in pairs too.'], art: `<path d="M-40 10 Q-40 -30 -14 -30 L0 -6 Q34 -2 40 16 V26 H-40Z" fill="#b48cf2" stroke="#8a66d0" stroke-width="4" stroke-linejoin="round"/><path d="M-40 26 H40" stroke="#fff" stroke-width="6"/>` },
    { word: 'crayon', facts: ['A crayon! Crayons go back in the box when we are done.'], art: `<g transform="rotate(40)"><rect x="-9" y="-40" width="18" height="62" rx="4" fill="#6fd08a" stroke="#3f9a5a" stroke-width="3"/><path d="M-9 22 L0 44 L9 22Z" fill="#6fd08a" stroke="#3f9a5a" stroke-width="3" stroke-linejoin="round"/></g>` },
  ];
  const DUSTER = `<path d="M10 20 L70 130" stroke="#b07a4a" stroke-width="12" stroke-linecap="round"/>${[[0, 0, '#ffd23f'], [-22, -12, '#ff9ec7'], [20, -16, '#ffd23f'], [-6, -32, '#ff9ec7'], [-28, 14, '#ffd23f'], [18, 12, '#ff9ec7']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="24" fill="${c}" stroke="#fff" stroke-width="3"/>`).join('')}`;
  K.scenes.clean = {
    enter(root) {
      const v = T.view();
      T.seek(root, v, {
        key: 'clean', n: 8, things: LOST, cover: 'dust', sfx: 'brush', fill: '#ffe9f4', cursor: DUSTER, done: 'The house is sparkling clean! Thank you for helping.',
        hint: 'Time to clean the house! Rub the duster over the dust to wipe it away. What was hiding under the dust?',
        coverArt: (k) => (k % 6 === 5 ? `<path d="M-60 -60 L60 60 M60 -60 L-60 60 M0 -70 V70 M-70 0 H70" stroke="#fff" stroke-width="4" opacity=".9"/><circle r="26" fill="none" stroke="#fff" stroke-width="3"/><circle r="52" fill="none" stroke="#fff" stroke-width="3"/><circle r="76" fill="#d9d1e6" opacity=".9"/>` : `<ellipse rx="72" ry="54" fill="#b9b2c4"/><circle cx="-30" cy="-22" r="36" fill="#c9c2d4"/><circle cx="32" cy="12" r="32" fill="#aaa2b8"/><circle cx="-10" cy="20" r="26" fill="#bdb5ca"/>`),
        bg: (vv, Y0, Y1) => { const fy = Y0 + (Y1 - Y0) * 0.45, k = vv.tall ? 1.7 : 1; return `<rect x="-900" y="${fy}" width="3000" height="3000" fill="#e9c9a8"/><rect x="-900" y="${fy}" width="3000" height="${14 * k}" fill="#fff"/>
          <g transform="translate(250 ${fy - 190 * k}) scale(${k})"><rect x="-90" y="-110" width="180" height="200" rx="12" fill="#bfe6ff" stroke="#fff" stroke-width="12"/><path d="M0 -110 V90 M-90 -10 H90" stroke="#fff" stroke-width="8"/></g>
          <g transform="translate(900 ${fy}) scale(${k})"><rect x="-120" y="-250" width="240" height="250" fill="#c99a72" stroke="#a87e5a" stroke-width="6"/><path d="M-120 -170 H120 M-120 -86 H120" stroke="#a87e5a" stroke-width="8"/></g>
          <ellipse cx="600" cy="${fy + (Y1 - fy) * 0.55}" rx="${vv.tall ? 480 : 420}" ry="${(Y1 - fy) * 0.32}" fill="#ffd1e8"/>`; },
      });
    },
  };

  /* ---------- the arcade (and the toy phone) ---------- */
  const RULES = [['Count to 8', [1, 2, 3, 4, 5, 6, 7, 8]], ['Count by 2s', [2, 4, 6, 8, 10, 12, 14, 16]], ['Count by 5s', [5, 10, 15, 20, 25, 30, 35, 40]], ['Count by 10s', [10, 20, 30, 40, 50, 60, 70, 80]], ['Count back from 10', [10, 9, 8, 7, 6, 5, 4, 3]], ['Count by 3s', [3, 6, 9, 12, 15, 18, 21, 24]], ['Odd numbers', [1, 3, 5, 7, 9, 11, 13, 15]]];
  const MATH = [['2 + 3', 5], ['4 + 4', 8], ['2 × 3', 6], ['10 − 3', 7], ['5 + 5', 10], ['2 × 2', 4], ['3 × 3', 9], ['6 + 6', 12], ['2 × 7', 14], ['20 − 5', 15], ['9 + 2', 11], ['4 × 5', 20]];
  const sayX = (t) => t.replace('×', 'times').replace('−', 'take away').replace('+', 'plus');
  const PETC = [['cat', '#ffb36b'], ['dog', '#b8855a'], ['bunny', '#ffffff'], ['fox', '#ff9a4a'], ['panda', '#ffffff'], ['owl', '#b48cf2'], ['turtle', '#6fd08a'], ['penguin', '#5a6a8a'], ['ladybug', '#ff5a6e'], ['piglet', '#ffb3c8']];
  const txt = (s) => `<text y="${s.length > 5 ? 13 : s.length > 3 ? 16 : 22}" text-anchor="middle" font-size="${s.length > 5 ? 36 : s.length > 3 ? 44 : 64}" fill="#6d4a92">${s}</text>`;
  K.scenes.arcade = {
    noCare: true,
    enter(root, opts) {
      const v = T.view(), tall = v.tall, phone = !!(opts && opts.phone), AR = T.state('arcade', { wins: 0, rule: 0, round: 0 });
      const X0 = tall ? 130 : 330, X1 = tall ? 1070 : 870, Y0 = tall ? v.top + 500 : 268, Y1 = tall ? v.bot - 480 : 672, W = X1 - X0, Hh = Y1 - Y0, mx = (X0 + X1) / 2;
      T.bg(root, phone
        ? `<rect x="${X0 - 34}" y="${Y0 - (tall ? 90 : 26)}" width="${W + 68}" height="${Hh + (tall ? 190 : 52)}" rx="${tall ? 90 : 40}" fill="#3a3550" stroke="#ff7fb2" stroke-width="${tall ? 12 : 7}"/><circle cx="${mx}" cy="${Y0 - (tall ? 44 : 13)}" r="${tall ? 14 : 6}" fill="#6a6580"/><rect x="${mx - (tall ? 120 : 60)}" y="${Y1 + (tall ? 44 : 10)}" width="${tall ? 240 : 120}" height="${tall ? 14 : 6}" rx="6" fill="#6a6580"/>`
        : `<rect x="${X0 - 56}" y="${Y0 - (tall ? 170 : 26)}" width="${W + 112}" height="${Hh + (tall ? 380 : 70)}" rx="${tall ? 60 : 30}" fill="#b48cf2" stroke="#8a66d0" stroke-width="${tall ? 12 : 7}"/>
          ${tall ? `<rect x="${X0}" y="${Y0 - 140}" width="${W}" height="100" rx="30" fill="#ffd166" stroke="#e6a52e" stroke-width="6"/><text x="${mx}" y="${Y0 - 68}" text-anchor="middle" font-size="64" fill="#8a4a00">ARCADE</text>
          <circle cx="${X0 + 170}" cy="${Y1 + 110}" r="56" fill="#8a66d0"/><path d="M${X0 + 170} ${Y1 + 110} V${Y1 + 40}" stroke="#5a4a6a" stroke-width="16" stroke-linecap="round"/><circle cx="${X0 + 170}" cy="${Y1 + 34}" r="30" fill="#ff5a6e"/>${[0, 1, 2].map((i) => `<circle cx="${X1 - 330 + i * 120}" cy="${Y1 + 110}" r="40" fill="${['#ffd23f', '#6fd08a', '#6cb6ff'][i]}" stroke="#fff" stroke-width="6"/>`).join('')}` : ''}`, phone ? '#ffe9f4' : '#4a2c6a');
      K.g(`<rect x="${X0}" y="${Y0}" width="${W}" height="${Hh}" rx="${tall ? 30 : 16}" fill="#1d1640"/>`, root, { 'pointer-events': 'none' });
      const scr = K.g('', root);
      T.back(root, v);
      const set = T.banner(root, v, ''), cap = T.caption(root, v);
      const wins = K.g('', root, { 'pointer-events': 'none' });
      const marq = () => { wins.innerHTML = `<g transform="translate(${tall ? 1010 : 1040} ${tall ? v.top + 70 : 300})">${A.label(`${AR.wins || 0} wins`, tall ? 40 : 28)}</g>`; };
      let game = 0, token = 0;
      const win = (msg) => {
        AR.wins = (AR.wins || 0) + 1; K.save.write(); K.audio.sfx('fanfare'); K.fx.confetti(40, 600, Y0); cap(msg); marq();
        if (AR.wins % 3 === 0) T.daily('arcade', 3, 600, v.M);
        const my = token; K.wait(2800).then(() => { if (my !== token) return; if (game === 0) { AR.rule = (AR.rule || 0) + 1; bubbles(); } else { AR.round = (AR.round || 0) + 1; match(); } });
      };
      const bubbles = () => {
        token++; game = 0; scr.innerHTML = '';
        const [name, seq] = RULES[(AR.rule || 0) % RULES.length], cols = tall ? 2 : 4, rows = 8 / cols, top = tall ? 130 : 66, r = Math.min(W / cols, (Hh - top) / rows) * 0.36;
        let idx = 0;
        set(name); cap(`${name}. Pop the bubbles in order!`);
        const prog = K.g('', scr, { 'pointer-events': 'none' });
        const showP = () => { prog.innerHTML = `<text x="${mx}" y="${Y0 + (tall ? 84 : 44)}" text-anchor="middle" font-size="${tall ? 54 : 30}" fill="#fff">${seq.slice(0, idx).join(', ')}${idx < 8 ? (idx ? ', ' : '') + '?' : ''}</text>`; };
        K.shuffle(seq.map((_, i) => i)).forEach((si, k) => {
          const n = seq[si], c = T.COL[k % 7][1], x = X0 + ((k % cols) + 0.5 + K.rand(-0.1, 0.1)) * (W / cols), y = Y0 + top + (Math.floor(k / cols) + 0.5) * ((Hh - top) / rows);
          const el = K.g(`<g class="in"><g class="bob" style="animation-delay:-${(k * 0.3).toFixed(1)}s"><circle r="${r}" fill="${c}" opacity=".88" stroke="#fff" stroke-width="${tall ? 6 : 3}"/><ellipse cx="${-r * 0.35}" cy="${-r * 0.42}" rx="${r * 0.22}" ry="${r * 0.13}" fill="#fff" opacity=".7"/><text y="${r * 0.27}" text-anchor="middle" font-size="${r * 0.8}" fill="#fff" stroke="${sh(c, -0.4)}" stroke-width="1.5">${n}</text></g></g>`, scr, { class: 'btn', transform: `translate(${x} ${y})` });
          K.tap(el, () => {
            if (n !== seq[idx]) { K.audio.sfx('boing'); K.replay(el.firstChild, 'pop', 400); cap(idx ? `What comes after ${seq[idx - 1]}?` : `Start with ${seq[0]}.`); return; }
            idx++; el.remove(); K.audio.sfx('bubble'); K.fx.bubbles(x, y); K.voice.say(String(n)); showP();
            if (idx === 8) win(`${seq.join(', ')}! You did it.`);
          });
        });
        showP();
      };
      const match = () => {
        token++; game = 1; scr.innerHTML = '';
        const math = (AR.round || 0) % 2 === 1, cols = tall ? 3 : 4, rows = 12 / cols, pad = tall ? 30 : 14, cw = (W - pad * 2) / cols, ch = (Hh - pad * 2) / rows, cs = Math.min(cw, ch);
        set(math ? 'Match the math' : 'Match the pictures'); cap(math ? 'Find the two cards that mean the same number.' : 'Find the two cards that match.');
        let cards = [], open = [], lock = false, left = 6;
        if (math) K.shuffle(MATH).slice(0, 6).forEach(([ex, val], id) => { const eq = `${sayX(ex)} is ${val}.`; cards.push({ id, face: txt(ex), say: sayX(ex), eq }, { id, face: txt(String(val)), say: String(val), eq }); });
        else K.shuffle(PETC).slice(0, 6).forEach(([t, c], id) => { const face = `<g transform="translate(0 34) scale(.95)">${A.pet(t, c)}</g>`; cards.push({ id, face, say: t }, { id, face, say: t }); });
        K.shuffle(cards).forEach((cd, k) => {
          const x = X0 + pad + ((k % cols) + 0.5) * cw, y = Y0 + pad + (Math.floor(k / cols) + 0.5) * ch, el = K.g('', scr, { class: 'btn', transform: `translate(${x} ${y})` });
          cd.draw = (up) => { cd.up = up; el.innerHTML = `<g class="inner"><rect x="${-cs * 0.42}" y="${-cs * 0.45}" width="${cs * 0.84}" height="${cs * 0.9}" rx="${cs * 0.1}" fill="${up ? '#fff' : '#8a66d0'}" stroke="${up ? '#ffc2e2' : '#fff'}" stroke-width="${tall ? 6 : 3}"/>${up ? `<g transform="scale(${(cs / 150).toFixed(2)})">${cd.face}</g>` : `<path d="${A.star(cs * 0.2)}" fill="#ffd166"/>`}</g>`; };
          cd.draw(false); cd.x = x; cd.y = y;
          K.tap(el, () => {
            if (lock || cd.up) return; cd.draw(true); K.audio.sfx('pop'); K.voice.say(cd.say); open.push(cd);
            if (open.length < 2) return;
            const [a, c2] = open; open = [];
            if (a.id !== c2.id) { lock = true; const my = token; K.wait(1100).then(() => { if (my !== token) return; a.draw(false); c2.draw(false); lock = false; }); return; }
            left--; K.audio.sfx('chime'); [a, c2].forEach((q) => K.fx.sparkle(q.x, q.y, { n: 8, spread: 60 })); if (math) cap(a.eq);
            if (!left) win(math ? 'You matched all the math!' : 'You matched them all!');
          });
        });
      };
      T.bar(root, v, [
        [`<circle cx="-14" cy="6" r="22" fill="#9fd2ff" stroke="#fff" stroke-width="4"/><circle cx="20" cy="-12" r="15" fill="#ff9ec7" stroke="#fff" stroke-width="4"/>`, 'bubbles', bubbles, 'url(#gBtnMint)'],
        [`<rect x="-34" y="-26" width="30" height="52" rx="6" fill="#8a66d0" stroke="#fff" stroke-width="4"/><rect x="4" y="-26" width="30" height="52" rx="6" fill="#fff" stroke="#ffc2e2" stroke-width="4"/>`, 'match', match, 'url(#gBtnLilac)'],
      ], tall ? {} : { x: 1040, y: 480, words: true });
      marq(); bubbles();
      K.hintOnce('arcade', 'Welcome to the arcade! In bubbles, pop the numbers in the right order. In match, find two cards that go together.');
    },
  };

  T.place('play', 'boardgame', 'rainbow path', 'Let us play the rainbow path game!', `<g transform="scale(.6)">${die(5)}</g>`);
  T.place('play', 'puzzle', 'puzzles', 'Puzzle time!', `<path d="M-34 -34 H-8 Q-16 -52 0 -52 Q16 -52 8 -34 H34 V-8 Q52 -16 52 0 Q52 16 34 8 V34 H-34Z" fill="#b48cf2" stroke="#8a66d0" stroke-width="4" stroke-linejoin="round"/>`);
  T.place('play', 'coloring', 'coloring', 'The coloring book!', `<g transform="rotate(35) scale(.7)"><rect x="-16" y="-70" width="32" height="110" rx="6" fill="#ff7fb2" stroke="#d05a90" stroke-width="4"/><path d="M-16 40 L0 78 L16 40Z" fill="#ff7fb2" stroke="#d05a90" stroke-width="4" stroke-linejoin="round"/></g>`);
  T.place('play', 'reading', 'story time', 'Let us read a story!', I.book);
  T.place('play', 'arcade', 'arcade', 'The arcade!', `<circle cy="22" r="26" fill="#8a66d0"/><path d="M0 22 V-14" stroke="#5a4a6a" stroke-width="10" stroke-linecap="round"/><circle cy="-22" r="18" fill="#ff5a6e" stroke="#fff" stroke-width="3"/>`);
  T.place('castle', 'clean', 'clean up', 'Time to clean the house!', `<g transform="translate(-8 -8) scale(.55)">${DUSTER}</g>`);
})();
