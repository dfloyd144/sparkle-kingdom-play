/* Play (1): the dream doll house (pick the dolls, long pink slide, pool, one-at-a-time swing chair),
   the ball run (each princess builds her own, with a jump), and building bricks. */
(function () {
  const A = K.art, I = A.icons, T = K.town, sh = K.shade;

  /* ---------- the dream doll house ---------- */
  const DOLLS = [['Mia', '#ff7fb2', '#6b3a1e', '#f6c9a8'], ['Zoe', '#6cb6ff', '#2a2230', '#8a5a3c'], ['Lily', '#b48cf2', '#f2c46a', '#fde2d1'], ['Ava', '#6fd08a', '#b8552e', '#fde2d1'], ['Nora', '#ffd23f', '#2a2230', '#c9925e'], ['Ruby', '#ff5a6e', '#8a5a3c', '#f6c9a8'], ['Skye', '#9fe0e8', '#f2c46a', '#8a5a3c'], ['Ella', '#ff9a4a', '#6b3a1e', '#c9925e']];
  const doll = ([, dress, hair, skin]) => `<ellipse rx="26" ry="6" fill="#5a3d7a" opacity=".14"/><rect x="-13" y="-22" width="9" height="22" rx="4" fill="${skin}"/><rect x="4" y="-22" width="9" height="22" rx="4" fill="${skin}"/>
    <path d="M-26 -84 Q-36 -48 -22 -42 L22 -42 Q36 -48 26 -84Z" fill="${hair}"/><path d="M-16 -62 L-30 -38 M16 -62 L30 -38" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
    <path d="M-16 -66 Q0 -74 16 -66 L28 -18 Q0 -8 -28 -18Z" fill="${dress}" stroke="${sh(dress, -0.25)}" stroke-width="3" stroke-linejoin="round"/>
    <circle cy="-88" r="24" fill="${skin}" stroke="${sh(skin, -0.18)}" stroke-width="2"/><path d="M-25 -90 Q-22 -118 0 -116 Q22 -118 25 -90 Q10 -104 -6 -102 Q-18 -100 -25 -90Z" fill="${hair}"/>
    <circle cx="-8" cy="-86" r="3.2" fill="#3a2a44"/><circle cx="8" cy="-86" r="3.2" fill="#3a2a44"/><path d="M-6 -77 Q0 -72 6 -77" stroke="#3a2a44" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="-14" cy="-80" rx="5" ry="3" fill="url(#gCheek)"/><ellipse cx="14" cy="-80" rx="5" ry="3" fill="url(#gCheek)"/>`;
  const SL = [[500, 372], [690, 372], [600, 800], [790, 836]], FLOORS = [390, 635, 880];
  const HOUSE = `<rect x="-3000" y="880" width="7000" height="3000" fill="#8fdc9a"/><rect x="40" y="150" width="460" height="730" fill="#ffe3f1" stroke="#ff9ec7" stroke-width="8"/>
    ${[['#e8f6ff', 150], ['#fff3c9', 395], ['#e9dcff', 640]].map(([c, y], r) => `<rect x="48" y="${y + 6}" width="218" height="230" fill="${c}"/><rect x="274" y="${y + 6}" width="218" height="230" fill="${r % 2 ? '#dff7e6' : '#ffe0ec'}"/><rect x="40" y="${y + 236}" width="460" height="10" fill="#ff9ec7"/>`).join('')}
    <rect x="266" y="150" width="8" height="730" fill="#ff9ec7"/><path d="M10 156 L270 16 L530 156Z" fill="#ff7fb2" stroke="#e0508f" stroke-width="8" stroke-linejoin="round"/><path d="M270 100 C240 70 250 50 270 66 C290 50 300 70 270 100Z" fill="#fff"/>
    ${[[110, 220], [340, 220], [110, 465], [340, 465]].map(([x, y]) => `<rect x="${x}" y="${y}" width="80" height="70" rx="10" fill="#bfe6ff" stroke="#fff" stroke-width="8"/>`).join('')}<path d="M330 880 V760 A40 40 0 0 1 410 760 V880Z" fill="#ff9ec7" stroke="#e0508f" stroke-width="6"/><circle cx="396" cy="826" r="6" fill="#ffd166"/>
    <ellipse cx="820" cy="856" rx="186" ry="52" fill="#fff" stroke="#e6e0f0" stroke-width="4"/><ellipse cx="820" cy="852" rx="168" ry="40" fill="#8fd4ff"/><path d="M720 846 q20 -10 40 0 M800 862 q20 -10 40 0 M870 842 q20 -10 40 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M${SL[0]} C${SL[1]} ${SL[2]} ${SL[3]}" stroke="#e0508f" stroke-width="58" fill="none" stroke-linecap="round"/><path d="M${SL[0]} C${SL[1]} ${SL[2]} ${SL[3]}" stroke="#ff9ec7" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M${SL[0]} C${SL[1]} ${SL[2]} ${SL[3]}" stroke="#ffd0e6" stroke-width="14" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M985 890 V556 H880 V640" stroke="#b48cf2" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M850 640 H910 L900 716 Q880 760 860 716Z" fill="none" stroke="#b48cf2" stroke-width="6"/><path d="M838 716 Q880 780 922 716 Q880 740 838 716Z" fill="#ffd166" stroke="#e6a52e" stroke-width="5" stroke-linejoin="round"/>`;

  K.scenes.dollhouse = {
    enter(root) {
      const v = T.view(), tall = v.tall, k = tall ? 1.2 : 0.6, ox = tall ? 0 : 290, oy = tall ? v.top + 330 : 150;
      const L = (x, y) => ({ x: ox + x * k, y: oy + y * k }), U = (p) => ({ x: (p.x - ox) / k, y: (p.y - oy) / k });
      const B = (t) => { const u = 1 - t, f = (i) => u * u * u * SL[0][i] + 3 * u * u * t * SL[1][i] + 3 * u * t * t * SL[2][i] + t * t * t * SL[3][i]; return L(f(0), f(1) - 14); };
      const D = T.state('dollhouse', { dolls: [0, 1, 2] }); if (!Array.isArray(D.dolls)) D.dolls = [0, 1, 2];
      T.bg(root, `<g transform="translate(${ox} ${oy}) scale(${k})">${HOUSE}</g>`, 'url(#gSky)');
      const dollG = K.g('', root);
      T.back(root, v);
      const cap = T.caption(root, v);
      const acts = []; let seat = null;
      const name = (a) => DOLLS[a.d][0];
      const pool = () => { const n = acts.filter((a) => a.where === 'pool').length, p = L(820, 720); if (n) K.fx.number(n, p.x, p.y, { sayText: n === 1 ? 'One doll in the pool.' : `${n} dolls in the pool.` }); };
      const splash = (a, x) => { const p = L(x, 866); a.setPos(p.x, p.y); a.where = 'pool'; a.busy = false; K.audio.sfx('splash'); K.fx.drops(p.x, p.y - 30 * k); K.fx.ripple(p.x, p.y); a.anim.classList.add('bob'); pool(); K.emit('play', { t: 'doll' }); };
      const slide = (a) => { a.busy = true; a.where = 'slide'; K.audio.sfx('swoosh'); cap(`Wheee! ${name(a)} slides down the long pink slide.`); K.tween(1300, (e) => { const p = B(e); a.setPos(p.x, p.y); }, 'in').then(() => splash(a, K.rand(740, 900))); };
      const place = (a) => {
        const u = U(a);
        if (K.dist(u.x, u.y, SL[0][0], SL[0][1]) < 120 || (u.x > 500 && u.x < 700 && u.y < 560)) return slide(a);
        if (K.dist(u.x, u.y, 880, 700) < 120) {
          if (seat && seat !== a) { K.audio.sfx('boing'); cap(`One at a time! ${name(seat)} is on the swing. ${name(a)} waits for a turn.`); const p = L(680, 880); a.setPos(p.x, p.y); a.where = 'ground'; a.play('a-hop', 450); return; }
          seat = a; a.where = 'seat'; const p = L(880, 744); a.setPos(p.x, p.y); K.audio.sfx('chime'); a.play('a-wiggle', 900); cap(`${name(a)} is on the swing chair. Tap her to jump in the pool!`); return;
        }
        if (Math.abs(u.x - 820) < 180 && Math.abs(u.y - 840) < 90) return splash(a, K.clamp(u.x, 700, 940));
        const fy = u.x > 40 && u.x < 500 ? FLOORS.slice().sort((p, q) => Math.abs(p - u.y) - Math.abs(q - u.y))[0] : 880, p = L(K.clamp(u.x, 30, 990), fy);
        a.setPos(p.x, p.y); a.where = 'house'; K.audio.sfx('pop');
      };
      const add = (d, pop) => {
        const spot = [[150, 880], [380, 635], [150, 390], [380, 390], [150, 635], [620, 880]][acts.length % 6], p = L(spot[0], spot[1]), a = new K.Actor(dollG, p.x, p.y, k * 1.05);
        a.d = d; a.anim.innerHTML = doll(DOLLS[d]); a.where = 'house'; acts.push(a); if (pop) { K.replay(a.anim, 'pop-in', 500); K.audio.sfx('sparkle'); }
        K.makeDraggable(a, {
          can: () => !a.busy, clamp: (x, y) => ({ x: K.clamp(x, ox + 20 * k, ox + 990 * k), y: K.clamp(y, oy + 150 * k, oy + 900 * k) }),
          lift: () => { if (seat === a) seat = null; a.anim.classList.remove('bob'); a.where = 'air'; },
          drop: () => place(a),
          tap: () => {
            if (a.where === 'seat') { seat = null; a.busy = true; const p0 = { x: a.x, y: a.y }, p1 = L(820, 866); K.audio.sfx('boing'); K.tween(600, (e) => a.setPos(K.lerp(p0.x, p1.x, e), K.lerp(p0.y, p1.y, e) - Math.sin(e * Math.PI) * 160 * k)).then(() => splash(a, 820)); return; }
            a.play(K.pick(['a-hop', 'a-twirl', 'a-wave']), 800); K.audio.sfx('giggle'); T.word(v, name(a), a.x, a.y - 150 * k);
          },
        });
      };
      D.dolls.forEach((d) => add(d));
      T.row(root, v, tall ? v.bot - 230 : 748, DOLLS.map((d) => ({ word: d[0], art: `<g transform="translate(0 34) scale(.56)">${doll(d)}</g>` })), (it, i) => {
        const at = D.dolls.indexOf(i);
        if (at >= 0) { const a = acts.find((q) => q.d === i); D.dolls.splice(at, 1); acts.splice(acts.indexOf(a), 1); if (seat === a) seat = null; K.fx.poof(a.x, a.y - 50 * k); a.root.remove(); K.voice.say(`Bye bye, ${it.word}.`); }
        else if (D.dolls.length >= 6) cap('Six dolls is a full house! Tap a doll below to send one home first.');
        else { D.dolls.push(i); add(i, true); K.voice.say(`${it.word} is here!`); }
        K.save.write();
      }, tall ? { per: 4, gap: 210, r: 84, say: false } : { per: 8, gap: 96, r: 40, say: false });
      K.hintOnce('dollhouse', 'The dream doll house! Pick your dolls at the bottom. Drag a doll to the top of the pink slide, into the pool, or onto the swing chair. Only one doll fits on the swing!');
    },
  };

  /* ---------- the ball run ---------- */
  const SEG = { gentle: ['#9fd2ff', 46, 1700, 'A gentle ramp. The ball rolls slowly.'], steep: ['#ff9ec7', 130, 800, 'A steep ramp. The ball rolls fast!'], bumpy: ['#c9a6ff', 60, 1500, 'A bumpy tube. Bump, bump, bump!'], jump: ['#ffd166', 70, 1300, 'A jump! The ball pops out and flies up.'] };
  const ORDER = Object.keys(SEG);
  K.scenes.ballrun = {
    noCare: true,
    enter(root) {
      const v = T.view(), tall = v.tall, S = K.save.data, N = 5, X0 = 170, X1 = 1030, ds = tall ? 1.3 : 0.4, W = tall ? 70 : 38;
      const Y0 = tall ? v.top + 500 : 258, DY = tall ? (v.bot - 800 - Y0) / (N - 1) : 88;
      const BR = T.state('ballrun', { runs: {}, last: {} }); if (!BR.runs) BR.runs = {}; if (!BR.last) BR.last = {};
      let who = S.cur, rolling = false;
      const run = () => BR.runs[who] || (BR.runs[who] = ['gentle', 'steep', 'jump', 'bumpy', 'steep'].map((t, k) => ORDER[(ORDER.indexOf(t) + who + (who ? k : 0)) % 4]));
      const pos = (i, t) => {
        const ty = run()[i], dir = i % 2 ? -1 : 1, x = (dir > 0 ? X0 : X1) + dir * (X1 - X0) * t; let y = Y0 + i * DY + SEG[ty][1] * ds * t;
        if (ty === 'bumpy') y -= Math.abs(Math.sin(t * Math.PI * 4)) * 26 * ds;
        if (ty === 'jump' && t > 0.38 && t < 0.72) y -= Math.sin(((t - 0.38) / 0.34) * Math.PI) * 150 * ds;
        return { x, y };
      };
      T.bg(root, '', '#fff3e6');
      const tubes = K.g('', root), ball = K.g(`<circle r="${W * 0.36}" fill="url(#gGold)" stroke="#e6a52e" stroke-width="3"/><circle cx="${-W * 0.1}" cy="${-W * 0.1}" r="${W * 0.1}" fill="#fff" opacity=".8"/>`, root, { 'pointer-events': 'none' });
      T.back(root, v);
      const set = T.banner(root, v, ''), cap = T.caption(root, v);
      const path = (i, a, b) => { let d = ''; for (let t = a; t <= b + 0.001; t += 0.02) { const p = pos(i, t); d += `${d ? 'L' : 'M'}${p.x.toFixed(0)} ${p.y.toFixed(0)}`; } return d; };
      const draw = () => {
        tubes.innerHTML = ''; set(`${S.names[who]}'s ball run`);
        for (let i = 0; i < N; i++) {
          const ty = run()[i], c = SEG[ty][0], parts = ty === 'jump' ? [[0, 0.38], [0.72, 1]] : [[0, 1]], m = pos(i, ty === 'jump' ? 0.2 : 0.5);
          const g = K.g(parts.map(([a, b]) => `<path d="${path(i, a, b)}" stroke="${sh(c, -0.2)}" stroke-width="${W + 8}" fill="none" stroke-linecap="round" opacity=".7"/><path d="${path(i, a, b)}" stroke="${c}" stroke-width="${W}" fill="none" stroke-linecap="round" opacity=".75"/><path d="${path(i, a, b)}" stroke="#fff" stroke-width="${W * 0.2}" fill="none" stroke-linecap="round" opacity=".5" transform="translate(0 ${-W * 0.22})"/>`).join('') + `<g transform="translate(${m.x} ${m.y - W * 0.9})">${A.label(ty, tall ? 40 : 24)}</g>`, tubes, { class: 'btn' });
          K.tap(g, () => { if (rolling) return; const r = run(); r[i] = ORDER[(ORDER.indexOf(r[i]) + 1) % 4]; K.save.write(); K.audio.sfx('pop'); draw(); cap(SEG[r[i]][3]); });
        }
        const e = pos(N - 1, 1), s0 = pos(0, 0);
        K.g(`<path d="M-46 -10 H46 L36 60 H-36Z" fill="#fff" stroke="#b48cf2" stroke-width="6" stroke-linejoin="round"/>`, tubes, { transform: `translate(${e.x + (N % 2 ? 0 : 0)} ${e.y + W * 0.7}) scale(${tall ? 1.3 : 0.75})`, 'pointer-events': 'none' });
        K.place(ball, s0.x, s0.y - W * 0.9);
      };
      const go = async () => {
        if (rolling) return; rolling = true; let ms = 0; const r = run();
        for (let i = 0; i < N; i++) {
          const dur = SEG[r[i]][2]; ms += dur; K.audio.sfx(r[i] === 'jump' ? 'boing' : r[i] === 'steep' ? 'swoosh' : 'tap');
          await K.tween(dur, (e) => { const p = pos(i, e); K.place(ball, p.x, p.y); }, r[i] === 'steep' ? 'in' : 'linear');
          if (i < N - 1) { const a = pos(i, 1), b = pos(i + 1, 0); ms += 200; K.audio.sfx('tap'); await K.tween(200, (e) => K.place(ball, K.lerp(a.x, b.x, e), K.lerp(a.y, b.y, e)), 'in'); }
        }
        const e = pos(N - 1, 1), sec = Math.round(ms / 100) / 10, last = BR.last[who]; K.place(ball, e.x, e.y + W * 0.9); K.audio.sfx('ding'); K.fx.sparkle(e.x, e.y, { n: 12, spread: 80 });
        T.word(v, `${sec} seconds`, 600, v.M, { size: tall ? 90 : 60, sayText: `${sec} seconds!` });
        K.wait(1800).then(() => cap(last === undefined || last === sec ? `The ball took ${sec} seconds. Tap a tube to change it, then roll again.` : sec < last ? `Faster than last time! ${sec} is less than ${last}. Steep ramps make the ball go fast.` : `Slower than last time. ${sec} is more than ${last}. Gentle ramps make the ball go slow.`));
        BR.last[who] = sec; K.save.write(); T.daily('ballrun', 2, 600, v.M); K.emit('play', { t: 'ballrun' }); rolling = false;
      };
      T.row(root, v, tall ? v.bot - 420 : 748, S.looks.map((look, i) => ({ word: S.names[i], art: `<g transform="translate(0 4) scale(.5)">${A.princessHead(look)}</g>` })), (it, i) => { if (rolling) return; who = i; draw(); }, Object.assign({ sel: S.cur }, tall ? { per: 7, gap: 152, r: 62 } : { per: 7, gap: 92, r: 36, x: 440 }));
      T.btn(root, v, tall ? 600 : 1136, tall ? v.bot - 190 : 600, I.play, tall ? 'roll the ball' : '', go, { r: tall ? 90 : 50, fill: 'url(#gBtnGold)' });
      draw();
      K.hintOnce('ballrun', 'Build a ball run! Tap a tube to change it: gentle, steep, bumpy, or a jump. Then tap the big button to roll the ball, and see how many seconds it takes. Every princess has her own ball run.');
    },
  };

  /* ---------- building bricks ---------- */
  const IDEAS = ['Build a tower 6 bricks tall.', 'Build a wall 2 rows high and 4 studs wide. How many studs is that?', 'Build stairs that go up, up, up.', 'Make a pattern: red, blue, red, blue.', 'Build a house with a door.', 'Build the first letter of your name.', 'Build a bridge with a hole underneath.', 'Use exactly 10 bricks.'];
  K.scenes.bricks = {
    enter(root) {
      const v = T.view(), tall = v.tall, NC = 8, CW = tall ? 128 : 66, CH = tall ? 84 : 46, NR = tall ? 11 : 9, GX = 600 - (NC * CW) / 2, GY = tall ? v.bot - 620 : 640;
      const BK = T.state('bricks', { list: [] }); if (!Array.isArray(BK.list)) BK.list = [];
      BK.list = BK.list.filter((b) => b && b.x >= 0 && b.x + b.w <= NC && b.y >= 0 && b.y < NR);
      let w = 2, c = 0, armed = 0, idea = -1;
      const art = (bw, col) => `${Array.from({ length: bw }, (_, i) => `<rect x="${i * CW + CW * 0.28}" y="${-CH - CH * 0.16}" width="${CW * 0.44}" height="${CH * 0.2}" rx="4" fill="${col}" stroke="${sh(col, -0.25)}" stroke-width="2.5"/>`).join('')}<rect x="2" y="${-CH + 2}" width="${bw * CW - 4}" height="${CH - 4}" rx="9" fill="${col}" stroke="${sh(col, -0.25)}" stroke-width="3.5"/><rect x="10" y="${-CH + 9}" width="${bw * CW - 20}" height="${CH * 0.2}" rx="5" fill="#fff" opacity=".35"/>`;
      T.bg(root, `<rect x="${GX - 16}" y="${GY}" width="${NC * CW + 32}" height="${tall ? 40 : 24}" rx="10" fill="#7fd8a8" stroke="#4fa87a" stroke-width="4"/>${Array.from({ length: NC }, (_, i) => `<rect x="${GX + i * CW + CW * 0.28}" y="${GY - CH * 0.14}" width="${CW * 0.44}" height="${CH * 0.16}" rx="4" fill="#7fd8a8" stroke="#4fa87a" stroke-width="2.5"/>`).join('')}`, '#eef7ff');
      const g = K.g('', root, { 'pointer-events': 'none' });
      const hit = K.el('rect', { x: GX - 20, y: GY - NR * CH - 40, width: NC * CW + 40, height: NR * CH + 80, fill: '#fff', opacity: 0 }, root);
      T.back(root, v);
      const set = T.banner(root, v, ''), cap = T.caption(root, v);
      const count = () => { const n = BK.list.length, st = BK.list.reduce((s, b) => s + b.w, 0); set(n ? `${n} ${n === 1 ? 'brick' : 'bricks'},  ${st} studs` : 'Tap to build!'); };
      const draw = () => { g.innerHTML = BK.list.slice().sort((p, q) => p.y - q.y).map((b) => `<g transform="translate(${GX + b.x * CW} ${GY - b.y * CH})">${art(b.w, T.COL[b.c][1])}</g>`).join(''); count(); };
      K.tap(hit, (p) => {
        const cx = Math.floor((p.x - GX) / CW), cy = Math.floor((GY - p.y) / CH); if (cx < 0 || cx >= NC) return;
        const at = BK.list.findIndex((b) => b.y === cy && cx >= b.x && cx < b.x + b.w);
        if (at >= 0) { BK.list.splice(at, 1); K.audio.sfx('pop'); K.save.write(); draw(); return; }
        const x = Math.min(cx, NC - w), y = BK.list.reduce((h, b) => (b.x < x + w && b.x + b.w > x ? Math.max(h, b.y + 1) : h), 0);
        if (y >= NR) { K.audio.sfx('boing'); cap('That tower touches the sky! Tap a brick to take it off.'); return; }
        BK.list.push({ x, y, w, c }); K.save.write(); K.audio.sfx('clink'); draw(); K.emit('play', { t: 'bricks' });
        const n = BK.list.length; if (n % 5 === 0) { K.fx.number(n, GX + (x + w / 2) * CW, GY - (y + 1.6) * CH, { sayText: `${n} bricks!` }); if (n === 10) T.daily('bricks', 2, 600, v.M); }
      });
      T.row(root, v, tall ? v.bot - 480 : 716, [1, 2, 3, 4].map((n) => ({ word: `${n} ${n === 1 ? 'stud' : 'studs'}`, art: `<g transform="translate(${-n * 9} 12) scale(${18 / CW})">${art(n, '#ff7fb2')}</g>` })), (it, i) => { w = i + 1; }, Object.assign({ sel: 1 }, tall ? { per: 4, gap: 170, r: 66, x: 400 } : { per: 4, gap: 78, r: 32, x: 250 }));
      T.swatches(root, v, tall ? v.bot - 310 : 772, (col, name, i) => { c = i; }, tall ? {} : { x: 320, r: 20, gap: 50 });
      const bx = tall ? [880, 1060] : [960, 1070], by = tall ? v.bot - 480 : 730;
      T.btn(root, v, bx[0], by, I.book, tall ? 'idea' : '', () => { idea = (idea + 1) % IDEAS.length; K.audio.sfx('chime'); cap(IDEAS[idea], { keep: true }); }, { r: tall ? 66 : 40, fill: 'url(#gBtnLilac)' });
      T.btn(root, v, bx[1], by, I.again, tall ? 'new' : '', () => { const now = performance.now(); if (now - armed > 3000) { armed = now; cap('Tap again to take all the bricks apart.'); return; } armed = 0; BK.list = []; K.save.write(); K.audio.sfx('whoosh'); draw(); }, { r: tall ? 66 : 40, fill: 'url(#gBtnMint)' });
      draw();
      K.hintOnce('bricks', 'Building bricks! Pick a brick size and a color. Tap above the green plate to stack a brick. Tap a brick to take it off.');
    },
  };

  T.place('play', 'dollhouse', 'doll house', 'The dream doll house!', `<g transform="translate(0 34) scale(.62)">${doll(DOLLS[0])}</g>`);
  T.place('play', 'ballrun', 'ball run', 'Let us build a ball run!', `<path d="M-38 -22 L30 -6 M34 8 L-34 26" stroke="#ff9ec7" stroke-width="14" stroke-linecap="round" opacity=".85"/><circle cx="-24" cy="-32" r="10" fill="url(#gGold)" stroke="#e6a52e" stroke-width="2.5"/>`);
  T.place('play', 'bricks', 'bricks', 'Let us build with bricks!', `<g transform="translate(-34 30) scale(.52)"><rect x="18" y="-56" width="28" height="12" rx="4" fill="#ff5a6e"/><rect x="84" y="-56" width="28" height="12" rx="4" fill="#ff5a6e"/><rect x="2" y="-46" width="126" height="44" rx="9" fill="#ff5a6e" stroke="#c93a52" stroke-width="4"/><rect x="50" y="-102" width="28" height="12" rx="4" fill="#6cb6ff"/><rect x="34" y="-92" width="62" height="44" rx="9" fill="#6cb6ff" stroke="#3f86d0" stroke-width="4"/></g>`);
})();
