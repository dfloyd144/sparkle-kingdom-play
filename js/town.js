/* Fun Town: the menu for the newer places, plus the helpers they share.
   T.view()   screen layout (upright phone or sideways)
   T.cast()   brings every princess and the pets into a place; each can be picked up, tapped, and wanders a little
   T.tray()   a tray of things to pull out and put anywhere (saved)
   Also here: chew necklaces and the car ride. */
(function () {
  const A = K.art, I = A.icons;
  const T = (K.town = {});

  /* How much of the stage is on screen right now (top and bottom, in stage units). */
  const span = () => {
    try { const m = K.stage.getScreenCTM(), r = K.stage.getBoundingClientRect(); return [(Math.max(r.top, 0) - m.f) / m.d, (Math.min(r.bottom, innerHeight) - m.f) / m.d]; } catch (e) { return [0, 800]; }
  };
  const baseBox = () => (innerWidth / innerHeight > 1.62 ? '0 64 1200 736' : '0 0 1200 800');
  T.view = () => {
    let [vTop, vBot] = span();
    // The upright layouts are drawn for a long phone screen. On a shorter upright screen (small phones, an iPad held upright)
    // zoom the whole place out a little so everything still fits; the normal view comes back when she leaves.
    // (done once per visit: measuring again while zoomed out must not undo it)
    const sc = K.cur;
    if (!(sc && sc._tvOn) && vBot - vTop > 1150 && vBot - vTop < 2260) {
      const k = (vBot - vTop) / 2260, W = 1200 / k;
      const box = `${(600 - W / 2).toFixed(1)} ${(400 - 400 / k).toFixed(1)} ${W.toFixed(1)} ${(800 / k).toFixed(1)}`;
      K.stage.setAttribute('viewBox', box);
      if (sc) { sc._tvOn = true; sc._tvBox = box; }
      if (sc && !sc._tvExit) { sc._tvExit = true; const old = sc.exit; sc.exit = function () { if (old) old.call(sc); sc._tvOn = false; K.stage.setAttribute('viewBox', baseBox()); }; }
      [vTop, vBot] = span();
    }
    if (sc) { sc._tvUsed = true; sc._tvTall = vBot - vTop > 1150; }
    const tall = vBot - vTop > 1150, top = tall ? vTop + 210 : 70, bot = tall ? vBot : 800;
    const v = { vTop, vBot: bot, tall, top, bot, H: bot - top, M: (top + bot) / 2, CS: tall ? 1.8 : 1 };
    v.Y = (f) => top + f * (bot - top);
    return v;
  };
  T.state = (key, def) => { const S = K.save.data; if (!S[key] || typeof S[key] !== 'object') S[key] = def; return S[key]; };
  T.today = () => new Date().toDateString();
  /** Stars for something only the first time each day. */
  T.daily = (key, n, x, y) => {
    const d = T.state('townDay', {});
    if (d[key] === T.today()) return false;
    d[key] = T.today(); K.save.write(); K.fx.stars(n, x, y);
    return true;
  };
  T.bg = (root, html, fill) => K.g(`<rect x="-900" y="-1500" width="3000" height="3800" fill="${fill || '#b9e0ff'}"/>${html || ''}`, root);
  T.back = (root, v) => K.button(root, v.tall ? 110 : 62, v.tall ? v.top + 70 : 150, I.arrowL, () => K.go('town'), { r: v.tall ? 62 : 38, fill: 'url(#gBtnLilac)' });
  /** A round button with a readable word under it (sized for the screen). */
  T.btn = (root, v, x, y, icon, word, fn, o = {}) => {
    const r = o.r || (v.tall ? 78 : 46);
    const b = K.button(root, x, y, icon, fn, { r, fill: o.fill });
    if (word) K.g(A.label(word, v.tall ? 40 : 22), b, { transform: `translate(0 ${r + (v.tall ? 44 : 28)})`, 'pointer-events': 'none' });
    return b;
  };
  /** A banner of text at the top of a place. */
  T.banner = (root, v, text, size) => {
    const g = K.g('', root, { transform: `translate(600 ${v.tall ? v.top + 70 : 112})`, 'pointer-events': 'none' });
    const set = (t) => { g.innerHTML = t ? A.label(t, size || (v.tall ? 46 : 30)) : ''; };
    set(text);
    return set;
  };

  /** Throw a little picture from one spot to another (food to a mouth, a cup to a hand). */
  T.toss = (art, x0, y0, x1, y1, s = 1, ms = 600) => {
    const e = K.g(art, K.layers.fx, { 'pointer-events': 'none' });
    return K.tween(ms, (t) => K.place(e, K.lerp(x0, x1, t), K.lerp(y0, y1, t) - Math.sin(t * Math.PI) * Math.max(80, Math.abs(x1 - x0) * 0.35), s * (1 - t * 0.35), t * 200), 'linear').then(() => e.remove());
  };
  const refit = () => {
    const sc = K.cur;
    if (!sc || !sc._tvUsed || K.scenes[K.curName] !== sc) return;
    K.stage.setAttribute('viewBox', baseBox());
    const [a, b] = span();
    if ((b - a > 1150) !== sc._tvTall) { sc._tvOn = false; if (!K.busy) K.go(K.curName); } else if (sc._tvOn && sc._tvBox) K.stage.setAttribute('viewBox', sc._tvBox);
  };
  addEventListener('resize', () => setTimeout(refit, 80));
  addEventListener('orientationchange', () => setTimeout(refit, 420));
  /** A word (or short sentence) that pops up and is read out loud. Works anywhere on an upright phone too. */
  let wordEl = null;
  T.word = (v, word, x, y, o = {}) => {
    if (wordEl) wordEl.remove();
    const size = o.size || (v.tall ? 84 : 54), w = word.length * size * 0.58 + size;
    const g = (wordEl = K.el('g', { 'pointer-events': 'none' }, K.layers.fx));
    g.innerHTML = `<g class="pop-in"><rect x="${-w / 2}" y="${-size * 0.95}" width="${w}" height="${size * 1.45}" rx="${size * 0.5}" fill="#fff" stroke="#ffc2e2" stroke-width="5" opacity=".96"/><text text-anchor="middle" y="${size * 0.2}" font-size="${size}" fill="#6d4a92">${word}</text></g>`;
    K.place(g, K.clamp(x, Math.min(600, w / 2 + 20), Math.max(600, 1180 - w / 2)), K.clamp(y, v.top + size, v.bot - size));
    if (o.say !== false) K.voice.say(o.sayText || word);
    let t = 0;
    K.every((dt) => { t += dt; if (!g.isConnected) return false; if (t > (o.hold || 1.9)) { g.remove(); if (wordEl === g) wordEl = null; return false; } });
  };
  /** A box of text near the top for facts and longer sentences (read out loud too). */
  T.caption = (root, v) => {
    const g = K.g('', root, { 'pointer-events': 'none' });
    let tm = 0;
    return (text, o = {}) => {
      clearTimeout(tm);
      if (!text) { g.innerHTML = ''; return; }
      const size = v.tall ? 44 : 27, maxC = v.tall ? 42 : 62, lines = [''];
      text.split(' ').forEach((w) => { const l = lines.length - 1; if ((lines[l] + ' ' + w).length > maxC) lines.push(w); else lines[l] = (lines[l] + ' ' + w).trim(); });
      const w = Math.min(1170, Math.max(...lines.map((l) => l.length)) * size * 0.56 + 70), h = lines.length * size * 1.3 + 30, y = v.tall ? v.top + 140 : 136;
      g.innerHTML = `<rect x="${600 - w / 2}" y="${y}" width="${w}" height="${h}" rx="26" fill="#fff" opacity=".96" stroke="#ffc2e2" stroke-width="5"/>` + lines.map((l, i) => `<text x="600" y="${y + 14 + size + i * size * 1.3}" text-anchor="middle" font-size="${size}" fill="#6d4a92">${l}</text>`).join('');
      if (o.say !== false) K.voice.say(text);
      if (!o.keep) tm = setTimeout(() => { g.innerHTML = ''; }, o.ms || 3000 + text.length * 75);
    };
  };

  /* ---------- chew necklaces ---------- */
  T.NECK_COLORS = ['#ff7fb2', '#c9a6ff', '#7fc4ff', '#7fd8a8', '#ffd166', '#ff9a6a', '#ffffff'];
  T.NECK_SHAPES = {
    heart: (c) => `<path d="M0 9 C-18 -4 -10 -17 0 -8 C10 -17 18 -4 0 9Z" fill="${c}"/>`,
    star: (c) => `<path d="${A.star(13)}" fill="${c}"/>`,
    donut: (c) => `<circle r="9" fill="none" stroke="${c}" stroke-width="8"/>`,
    gem: (c) => `<path d="M-12 -4 L-6 -11 H6 L12 -4 L0 12Z" fill="${c}"/><path d="M-12 -4 H12" stroke="#fff" stroke-width="1.5" opacity=".7"/>`,
    drop: (c) => `<path d="M0 -14 Q12 2 0 11 Q-12 2 0 -14Z" fill="${c}"/>`,
    moon: (c) => `<path d="M4 -12 A12 12 0 1 0 12 4 A9 9 0 1 1 4 -12Z" fill="${c}"/>`,
    flower: (c) => `${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(Math.sin(a * Math.PI / 180) * 8).toFixed(1)}" cy="${(-Math.cos(a * Math.PI / 180) * 8).toFixed(1)}" r="6" fill="${c}"/>`).join('')}<circle r="4" fill="#fff6b0"/>`,
  };
  T.neckArt = (n) => {
    const c = T.NECK_COLORS[n.c] || T.NECK_COLORS[0], shape = T.NECK_SHAPES[n.s] || T.NECK_SHAPES.heart;
    return `<path d="M-15 -121 Q0 -88 15 -121" stroke="${K.shade(c, -0.25)}" stroke-width="3.5" fill="none"/><g class="pend" transform="translate(0 -96)"><g stroke="${K.shade(c, -0.3)}" stroke-width="2" stroke-linejoin="round">${shape(c)}</g></g>`;
  };
  T.wear = (a, n) => {
    const old = a.anim.querySelector('.neck'); if (old) old.remove();
    if (n) K.g(T.neckArt(n), a.anim, { class: 'neck' });
  };
  T.chew = (a) => {
    const p = a.anim.querySelector('.pend'); if (!p || a._chew) return false;
    a._chew = true; a.happy(1600);
    K.tween(350, (t) => p.setAttribute('transform', `translate(0 ${K.lerp(-96, -133, t).toFixed(1)})`))
      .then(() => { K.audio.sfx('munch'); return K.tween(900, (t) => p.setAttribute('transform', `translate(${(Math.sin(t * 20) * 2).toFixed(1)} -133)`), 'linear'); })
      .then(() => K.tween(300, (t) => p.setAttribute('transform', `translate(0 ${K.lerp(-133, -96, t).toFixed(1)})`)))
      .then(() => { a._chew = false; });
    return true;
  };

  /* ---------- everyone comes along ---------- */
  T.cast = (root, v, o = {}) => {
    const S = K.save.data, s = o.s || (v.tall ? 1.45 : 0.78), [y0, y1] = o.band, [x0, x1] = o.xs || [100, 1100];
    const g = K.g('', root), list = [], neck = T.state('neck', {});
    const pets = o.pets === false ? [] : K.pets.list().slice(0, o.maxPets || 4);
    const girls = o.girls || S.looks.map((_, i) => i);
    const n = girls.length + pets.length;
    const per = Math.max(2, Math.min(n, Math.floor((x1 - x0) / (150 * s)) + 1)), rows = Math.ceil(n / per);
    const spot = (k) => {
      const r = Math.floor(k / per), c = k % per, inRow = Math.min(per, n - r * per);
      const [s0, s1] = o.start || [y0, y1];
      return { x: x0 + ((c + 0.5) * (x1 - x0)) / inRow + K.rand(-12, 12), y: rows === 1 ? (s0 + s1) / 2 : s0 + (r * (s1 - s0)) / (rows - 1) };
    };
    const C = { g, list, s, band: [y0, y1], xs: [x0, x1] };
    C.top = (a) => a.y - (a.kind === 'girl' ? 250 : 150) * a.s;
    C.react = (a) => {
      if (a.kind === 'girl' && Math.random() < 0.4 && T.chew(a)) { T.word(v, a.name, a.x, C.top(a) - 40); return; }
      a.happy(); a.play(K.pick(['a-twirl', 'a-hop', 'a-wave', 'a-jump']), 900);
      K.audio.sfx(a.kind === 'pet' ? 'giggle' : 'sparkle'); T.word(v, a.name, a.x, C.top(a) - 40);
    };
    const mk = (a, kind, name) => {
      a.kind = kind; a.name = name; list.push(a);
      K.makeDraggable(a, {
        can: () => !a.busy,
        clamp: (x, y) => ({ x: K.clamp(x, x0, x1), y: a.homeY !== undefined ? a.homeY : K.clamp(y, o.dragTop === undefined ? y0 : o.dragTop, y1) }),
        tap: () => { if (a.busy) return; if (o.tap) o.tap(a); else C.react(a); },
        drop: () => { if (o.drop) o.drop(a); },
      });
    };
    girls.forEach((i, k) => { const p = spot(k), a = new K.Princess(g, S.looks[i], p.x, p.y, s); a.i = i; if (o.art) a.anim.innerHTML = o.art(i, S.looks[i]); else if (neck[i]) T.wear(a, neck[i]); mk(a, 'girl', S.names[i]); });
    // o.petAt puts the pets somewhere of their own (up on a counter or table) so they are not hidden behind it
    pets.forEach((p, k) => { const q = o.petAt ? o.petAt(k) : spot(girls.length + k), a = new K.Actor(o.petAt ? o.petLayer : g, q.x, q.y, s * 0.72, 'pet'); if (o.petAt) a.homeY = q.y; a.anim.innerHTML = A.pet(p.type, p.color); a.pet = p; mk(a, 'pet', p.name); });
    C.girls = list.filter((a) => a.kind === 'girl'); C.pets = list.filter((a) => a.kind === 'pet');
    C.me = C.girls.find((a) => a.i === S.cur) || C.girls[0];
    C.free = (kind) => list.filter((a) => !a.busy && !a.dragging && (!kind || a.kind === kind));
    C.near = (x, y, kind) => C.free(kind).sort((a, b) => K.dist(a.x, a.y, x, y) - K.dist(b.x, b.y, x, y))[0];
    C.cheer = () => list.forEach((a, k) => K.wait(k * 70).then(() => { if (!a.busy && !a.dragging) { a.happy(); a.play('a-hop', 450); } }));
    C.say = (a, text) => T.word(v, text, a.x, C.top(a) - 30, { size: v.tall ? 50 : 30 });
    C.go = (a, x, y, sp) => a.walkTo(K.clamp(x, x0, x1), K.clamp(y, y0, y1), (sp || 330) * (v.tall ? 1.7 : 1));
    if (o.wander !== false) {
      let t = 2.5;
      K.every((dt) => {
        t -= dt; if (t > 0) return; t = K.rand(1.6, 3.4);
        const a = K.pick(C.free()); if (!a || a.anim.classList.contains('walk')) return;
        if (Math.random() < 0.6) C.go(a, a.x + K.rand(-240, 240), a.y + K.rand(-140, 140), 140); else a.play(K.pick(['a-hop', 'a-wave', 'a-wiggle']), 800);
      });
    }
    let st = 0;
    K.every((dt) => { st += dt; if (st > 0.25) { st = 0; K.sortByY(g, o.petAt ? C.girls : list); } });
    T.lastCast = C;
    return C;
  };

  /* ---------- a tray of things to pull out ---------- */
  T.tray = (root, layer, v, items, store, o = {}) => {
    // o.in / o.out turn screen positions into saved positions and back, so things stay put when the phone is turned
    const tall = v.tall, r = tall ? 72 : 42, y = o.y || (tall ? v.bot - 330 : 745), per = tall ? 5 : 8, gap = tall ? 175 : 100, xA = tall ? 250 : 262;
    const byId = {}; items.forEach((it) => (byId[it.id] = it));
    const ps = o.s || (tall ? 1.7 : 1), g = K.g('', root), max = o.max || 40;
    const inTray = (p) => p.y > y - r - 20;
    const out = (rec) => (o.out ? o.out(rec) : rec);
    const setRec = (rec, x, yy) => { const q = o.in ? o.in({ x, y: yy }) : { x, y: yy }; rec.x = Math.round(q.x); rec.y = Math.round(q.y); };
    const show = (el, rec, it) => { const q = out(rec); K.place(el, q.x, q.y, ps * (it.s || 1)); };
    const drop = (rec, it, el, p) => {
      if (inTray(p)) { el.remove(); const k = store.indexOf(rec); if (k >= 0) store.splice(k, 1); K.audio.sfx('pop'); }
      else { K.audio.sfx('boing'); if (o.placed) o.placed(rec, it, el, out(rec)); }
      K.save.write();
    };
    const put = (rec) => {
      const it = byId[rec.t]; if (!it) return null;
      const el = K.g(`<g class="in">${it.draw ? it.draw(rec) : it.art}</g><circle r="${it.hit || 54}" fill="#fff" opacity="0"/>`, layer);
      show(el, rec, it);
      K.drag(el, {
        move: (p, dx, dy, moved) => { if (!moved) return; if (el.nextSibling) layer.appendChild(el); setRec(rec, p.x, p.y - 30); show(el, rec, it); },
        end: (p) => drop(rec, it, el, p),
        tap: () => { const q = out(rec); K.replay(el.firstChild, 'pop', 500); T.word(v, it.word, q.x, q.y - 90 * ps); if (o.tap) o.tap(rec, it, el, q); else K.audio.sfx('sparkle'); },
      });
      return el;
    };
    let page = 0;
    const slots = K.g('', g);
    const draw = () => {
      slots.innerHTML = '';
      items.slice(page * per, page * per + per).forEach((it, k) => {
        const b = K.g(`<circle r="${r}" cy="5" fill="#e9a6cf" opacity=".7"/><circle r="${r}" fill="#fff" stroke="#ffb3d4" stroke-width="5"/><g transform="scale(${((r / 62) * (it.ts || 1)).toFixed(2)})">${it.art}</g>`, slots, { transform: `translate(${xA + k * gap} ${y})`, class: 'btn' });
        let rec = null, el = null;
        K.drag(b, {
          move: (p, dx, dy, moved) => {
            if (!moved) return;
            if (!rec) { if (store.length >= max) return; rec = { t: it.id, x: 0, y: 0 }; setRec(rec, p.x, p.y - 30); store.push(rec); el = put(rec); K.audio.sfx('pop'); }
            setRec(rec, p.x, p.y - 30); show(el, rec, it);
          },
          end: (p) => { if (!rec) return; drop(rec, it, el, p); rec = el = null; },
          tap: () => {
            if (store.length >= max) { K.voice.say('That is a lot! Drag one back to the tray to make room.'); return; }
            const q = o.spawn ? o.spawn(it) : { x: K.rand(300, 900), y: y - (tall ? 560 : 300) };
            const nr = { t: it.id, x: 0, y: 0 }; setRec(nr, q.x, q.y); store.push(nr);
            const e2 = put(nr); K.audio.sfx('pop'); T.word(v, it.word, q.x, q.y - 90 * ps); K.replay(e2.firstChild, 'pop', 500);
            if (o.placed) o.placed(nr, it, e2, out(nr)); K.save.write();
          },
        });
      });
    };
    if (items.length > per) {
      const pages = Math.ceil(items.length / per);
      K.button(g, tall ? 88 : 168, y, I.arrowL, () => { page = (page + pages - 1) % pages; draw(); }, { r: r * 0.7, fill: 'url(#gBtnLilac)' });
      K.button(g, tall ? 1112 : 1056, y, I.arrowR, () => { page = (page + 1) % pages; draw(); }, { r: r * 0.7, fill: 'url(#gBtnLilac)' });
    }
    draw();
    store.slice().forEach(put);
    return { put, y };
  };

  /* ---------- little pictures for the menu ---------- */
  const PIC = {
    park: `<circle cy="-8" r="34" fill="none" stroke="#c9a6ff" stroke-width="5"/>${[0, 60, 120, 180, 240, 300].map((a, i) => `<path d="M0 -8 L${(Math.cos(a * Math.PI / 180) * 34).toFixed(1)} ${(-8 + Math.sin(a * Math.PI / 180) * 34).toFixed(1)}" stroke="#c9a6ff" stroke-width="3"/><circle cx="${(Math.cos(a * Math.PI / 180) * 34).toFixed(1)}" cy="${(-8 + Math.sin(a * Math.PI / 180) * 34).toFixed(1)}" r="8" fill="${['#ff9ec7', '#ffd166', '#9fd2ff', '#a6eec0', '#ffb38a', '#ff7d9c'][i]}"/>`).join('')}<path d="M0 -8 L-22 40 H22Z" fill="none" stroke="#9a7fe0" stroke-width="5" stroke-linejoin="round"/>`,
    cruise: `<path d="M-44 4 H44 L32 28 H-32Z" fill="#fff" stroke="#7fa8e0" stroke-width="4" stroke-linejoin="round"/><rect x="-24" y="-16" width="48" height="20" rx="4" fill="#ffd1e8" stroke="#e0609a" stroke-width="3"/><rect x="-6" y="-36" width="14" height="20" fill="#ff7fb2"/>${[-14, 0, 14].map((x) => `<circle cx="${x}" cy="-6" r="4" fill="#9fd2ff"/>`).join('')}<path d="M-46 36 q11 -10 23 0 t23 0 t23 0 t23 0" stroke="#6cb6ff" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    web: `${[0, 30, 60, 90, 120, 150].map((a) => `<path d="M${(-Math.cos(a * Math.PI / 180) * 42).toFixed(1)} ${(-Math.sin(a * Math.PI / 180) * 42).toFixed(1)} L${(Math.cos(a * Math.PI / 180) * 42).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 42).toFixed(1)}" stroke="#b9a6d6" stroke-width="2.5"/>`).join('')}<circle r="16" fill="none" stroke="#b9a6d6" stroke-width="2.5"/><circle r="30" fill="none" stroke="#b9a6d6" stroke-width="2.5"/><circle r="10" fill="#5a3d7a"/><circle cx="-3" cy="-2" r="2.4" fill="#fff"/><circle cx="4" cy="-2" r="2.4" fill="#fff"/>`,
    house: `<path d="M-34 -6 V34 H34 V-6" fill="#fff3c9" stroke="#e6b84a" stroke-width="4"/><path d="M-44 -4 L0 -40 L44 -4Z" fill="#ff8fc0" stroke="#e0609a" stroke-width="4" stroke-linejoin="round"/><rect x="-9" y="8" width="18" height="26" rx="3" fill="#c9a6ff" stroke="#9a7fe0" stroke-width="3"/><rect x="14" y="2" width="14" height="14" fill="#9fd2ff" stroke="#fff" stroke-width="2"/>`,
    yard: `<path d="M-36 34 L-20 -34 H20 L36 34" fill="none" stroke="#e0609a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 -34 V14 M8 -34 V14" stroke="#9a7fe0" stroke-width="3"/><rect x="-14" y="12" width="28" height="8" rx="3" fill="#ffd166" stroke="#e6a52e" stroke-width="2"/>`,
    playroom: `<rect x="-36" y="0" width="30" height="30" rx="4" fill="#ff9ec7" stroke="#e0609a" stroke-width="3"/><rect x="-2" y="0" width="30" height="30" rx="4" fill="#9fd2ff" stroke="#5aa7d8" stroke-width="3"/><rect x="-18" y="-32" width="30" height="30" rx="4" fill="#ffe27f" stroke="#e6b84a" stroke-width="3"/><text x="-21" y="23" font-size="22" text-anchor="middle" fill="#fff">A</text><text x="13" y="23" font-size="22" text-anchor="middle" fill="#fff">B</text><text x="-3" y="-9" font-size="22" text-anchor="middle" fill="#fff">C</text>`,
    craft: I.palette,
    sleepover: `<rect x="-40" y="-12" width="80" height="40" rx="18" fill="#c9a6ff" stroke="#9a7fe0" stroke-width="4"/><path d="M-8 -12 V28" stroke="#9a7fe0" stroke-width="3"/><circle cx="-24" cy="6" r="13" fill="#fde2d1" stroke="#e8b89a" stroke-width="2"/><path d="M-30 4 q3 -3 6 0 M-22 4 q3 -3 6 0" stroke="#4a2c5a" stroke-width="2" fill="none"/><path d="M24 -40 A14 14 0 1 0 36 -24 A11 11 0 1 1 24 -40Z" fill="#fff6b0" stroke="#e6b84a" stroke-width="2"/>`,
    cafe: `<path d="M-26 -10 H26 L20 34 H-20Z" fill="#fff" stroke="#c9a6ff" stroke-width="4" stroke-linejoin="round"/><rect x="-30" y="-20" width="60" height="12" rx="5" fill="#ff8fc0" stroke="#e0609a" stroke-width="3"/><circle cy="12" r="11" fill="#7fd8a8"/><path d="${A.star(7)}" transform="translate(0 12)" fill="#fff"/><path d="M-10 -30 q-6 -8 0 -16 M6 -30 q-6 -8 0 -16" stroke="#c9a6ff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    party: `<rect x="-36" y="0" width="72" height="34" rx="8" fill="#fff8f2" stroke="#e8c890" stroke-width="3"/><path d="M-36 12 q9 10 18 0 t18 0 t18 0 t18 0" stroke="#ff8fc0" stroke-width="6" fill="none"/>${[-20, 0, 20].map((x, i) => `<rect x="${x - 3}" y="-22" width="6" height="22" rx="2" fill="${['#9fd2ff', '#ffd166', '#c9a6ff'][i]}"/><path d="M${x} -36 q6 8 0 12 q-6 -4 0 -12Z" fill="#ffb84d"/>`).join('')}`,
    movies: `<path d="M-26 -10 H26 L18 38 H-18Z" fill="#fff" stroke="#e0609a" stroke-width="4" stroke-linejoin="round"/><path d="M-13 -10 L-9 38 M0 -10 V38 M13 -10 L9 38" stroke="#ff7fb2" stroke-width="7"/>${[[-18, -18], [-4, -24], [10, -20], [20, -14], [-10, -34], [6, -36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff6c2" stroke="#e6c46a" stroke-width="2"/>`).join('')}`,
    trip: `<path d="M-44 12 Q-44 -8 -28 -10 L-16 -30 H16 L28 -10 Q46 -8 44 12 Q44 20 36 20 H-36 Q-44 20 -44 12Z" fill="#ff8fc0" stroke="#e0609a" stroke-width="4" stroke-linejoin="round"/><path d="M-12 -24 H12 L20 -10 H-20Z" fill="#dff4ff"/><circle cx="-24" cy="22" r="11" fill="#5a4a6a"/><circle cx="24" cy="22" r="11" fill="#5a4a6a"/><circle cx="-24" cy="22" r="4" fill="#fff"/><circle cx="24" cy="22" r="4" fill="#fff"/>`,
    necklace: `<path d="M-30 -34 Q0 30 30 -34" stroke="#c9a6ff" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(0 14) scale(1.7)"><path d="M0 9 C-18 -4 -10 -17 0 -8 C10 -17 18 -4 0 9Z" fill="#ff7fb2" stroke="#e0609a" stroke-width="2"/></g>`,
  };
  T.PIC = PIC;
  I.town = `<g transform="scale(.8)">${PIC.park}</g>`;

  /* The menu is sorted into picture tabs. The first tab is the town she already knows; every other tab is a theme.
     A place is [scene, word, what to say, picture]. Other files add their places with T.place(tab, ...). */
  const TABS = [
    { id: 'town', word: 'town', icon: `<g transform="scale(.8)">${PIC.park}</g>`, places: [
      ['park', 'fun park', 'To the fun park!'], ['cruise', 'cruise ship', 'All aboard the cruise ship!'], ['web', 'bug corner', 'To the bug corner of the garden!'],
      ['house', 'new house', 'Let us decorate the new house!'], ['yard', 'backyard', 'Out to the backyard!'], ['playroom', 'playroom', 'To the playroom!'],
      ['craft', 'craft table', 'Time to make art!'], ['sleepover', 'sleepover', 'Sleepover time!'], ['cafe', 'cafe', 'To the Sparkle Cafe!'],
      ['party', 'birthday', 'It is a birthday party!'], ['movies', 'movies', 'To the movie theater!'], ['trip', 'car ride', 'Everybody in the cars!'], ['necklace', 'necklaces', 'Pick a chew necklace!']] },
    { id: 'holiday', word: 'holidays', icon: `<g transform="scale(.95)">${A.xmas('tree')}</g>`, places: [['christmas', 'Christmas castle', 'To the Christmas castle!', I.present]] },
    { id: 'animals', word: 'animals', icon: I.paw, places: [['pets', 'my pets', 'To the pets!', I.paw], ['unicorn', 'my unicorn', 'To the unicorn!', I.unicorn]] },
    { id: 'outside', word: 'outside', icon: I.flower, places: [['garden', 'garden', 'To the garden!', I.flower]] },
    { id: 'play', word: 'play', icon: `<g transform="scale(.8)">${PIC.playroom}</g>`, places: [] },
    { id: 'castle', word: 'castle', icon: I.castle, places: [['kingdom', 'castle map', 'Back to the castle!', I.castle], ['room', 'my room', 'To my room!', I.bed], ['dressup', 'dress up', 'Time to dress up!', I.mirror],
      ['bath', 'bathroom', 'To the bathroom!', I.toilet], ['bakery', 'cook', 'Time to cook!', I.pot], ['spellbook', 'school', 'Time for school!', I.book], ['ball', 'ball', 'To the ball!', I.ballroom],
      ['tea', 'tea party', 'Tea party time!', I.teacup], ['tv', 'TV show', 'Time for a show!', I.tv], ['worlds', 'worlds', 'To the magic worlds!', I.rocket]] },
  ];
  T.TABS = TABS;
  /** Add a place to a tab (before the shortcuts to places she already knows). */
  T.place = (tab, id, word, say, pic) => {
    const t = TABS.find((q) => q.id === tab); PIC[id] = pic;
    if (tab === 'town') t.places.push([id, word, say]); else { t.n = t.n || 0; t.places.splice(t.n++, 0, [id, word, say]); }
  };
  let tabNow = 'town';
  K.scenes.town = {
    enter(root) {
      const v = T.view(), tall = v.tall;
      T.bg(root, `<g transform="translate(600 ${tall ? v.top + 520 : 560})">${A.rainbow(tall ? 560 : 520, 18, 0.28)}</g>${[[160, 0.06], [900, 0.03], [520, 0.5], [1040, 0.62], [120, 0.8]].map(([x, f]) => `<g class="drift" style="animation-duration:80s"><g transform="translate(${x} ${v.Y(f)})">${A.cloud(tall ? 1 : 0.6)}</g></g>`).join('')}`);
      // come back to the tab of the place she just left; from the castle, the town she knows comes first
      const from = TABS.find((t) => K.prevName !== 'kingdom' && t.id !== 'castle' && t.places.some((q) => q[0] === K.prevName));
      if (from) tabNow = from.id; else if (K.prevName === 'kingdom' || !TABS.some((t) => t.id === tabNow)) tabNow = 'town';
      const grid = K.g('', root), tabG = K.g('', root);
      const ty = tall ? v.top + 100 : 152, tr = tall ? 80 : 40, tgap = tall ? 194 : 150, tx0 = 600 - ((TABS.length - 1) * tgap) / 2;
      const drawTabs = () => {
        tabG.innerHTML = '';
        TABS.forEach((t, k) => {
          const on = t.id === tabNow;
          const b = K.button(tabG, tx0 + k * tgap, ty, t.icon, () => { tabNow = t.id; K.voice.say(t.word); drawTabs(); draw(); }, { r: on ? tr * 1.12 : tr, fill: on ? 'url(#gBtnGold)' : 'url(#gBtnLilac)' });
          K.g(A.label(t.word, tall ? 38 : 21), b, { transform: `translate(0 ${tr + (tall ? 54 : 32)})`, 'pointer-events': 'none' });
        });
      };
      const draw = () => {
        grid.innerHTML = '';
        const list = TABS.find((t) => t.id === tabNow).places.filter((q) => K.scenes[q[0]]);
        const cols = tall ? 3 : 5, rows = Math.max(tall ? 4 : 2, Math.ceil(list.length / cols)), r = tall ? (rows > 4 ? 104 : 116) : rows > 2 ? 56 : 64;
        const cw = 1200 / cols, y0 = tall ? v.top + 420 : rows > 2 ? 316 : 350, rh = tall ? (v.bot - 340 - y0) / (rows - 1) : rows > 2 ? 172 : 220;
        list.forEach(([id, word, say, pic], k) => {
          const row = Math.floor(k / cols), c = k % cols, inRow = Math.min(cols, list.length - row * cols);
          const x = 600 + (c - (inRow - 1) / 2) * cw, y = y0 + row * rh;
          T.btn(grid, v, x, y, pic || PIC[id] || I.star, word, () => { K.voice.say(say); K.wait(800).then(() => K.go(id)); }, { r });
        });
      };
      drawTabs(); draw();
      K.hintOnce('town', 'Welcome to Fun Town! Tap a picture at the top to see more places. Where do you want to go?');
    },
  };

  /* ---------- chew necklaces ---------- */
  K.scenes.necklace = {
    enter(root) {
      const v = T.view(), S = K.save.data, neck = T.state('neck', {});
      T.bg(root, `${A.groundRect(v.tall ? v.Y(0.5) : 500, '#ffe9f4')}`, '#fff3fa');
      T.back(root, v);
      const set = T.banner(root, v, 'Tap a princess. Then pick her necklace.');
      let ring = null;
      let sel = null;
      const C = T.cast(root, v, { band: v.tall ? [v.Y(0.3), v.Y(0.52)] : [380, 470], pets: false, wander: false, s: v.tall ? 1.35 : 0.8, tap: (a) => pick(a) });
      ring = K.g(`<g class="bob"><path d="M-22 -20 H22 L0 14Z" fill="#ff7fb2" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>`, root, { 'pointer-events': 'none' });
      const pick = (a) => { sel = a; K.audio.sfx('pop'); a.play('a-hop', 450); set(`${a.name}'s necklace`); K.voice.say(a.name); };
      K.every(() => { if (sel) K.place(ring, sel.x, sel.y - 290 * sel.s, v.tall ? 1.6 : 1); });
      const cur = () => neck[sel.i] || (neck[sel.i] = { s: 'heart', c: 0 });
      const apply = () => {
        T.wear(sel, neck[sel.i]); K.save.write(); K.fx.sparkle(sel.x, sel.y - 110 * sel.s, { n: 10, spread: 60 });
        K.wait(350).then(() => { T.chew(sel); C.say(sel, K.pick(['Chomp chomp!', 'I love it!', 'So chewy!'])); });
      };
      const shapes = Object.keys(T.NECK_SHAPES), r = v.tall ? 62 : 40, gap = v.tall ? 150 : 118, x0 = 600 - 3 * gap;
      const ys = v.tall ? v.bot - 560 : 590, yc = v.tall ? v.bot - 370 : 705;
      shapes.forEach((sh, k) => K.button(root, x0 + k * gap, ys, `<g transform="scale(2.2)" stroke="#e0609a" stroke-width="1.2">${T.NECK_SHAPES[sh]('#ff7fb2')}</g>`, () => { cur().s = sh; K.voice.say(sh); apply(); }, { r }));
      T.NECK_COLORS.forEach((c, k) => K.button(root, x0 + k * gap, yc, `<circle r="30" fill="${c}" stroke="${K.shade(c, -0.25)}" stroke-width="4"/>`, () => { cur().c = k; apply(); }, { r }));
      if (v.tall) T.btn(root, v, 600, v.bot - 160, I.again, 'no necklace', () => { delete neck[sel.i]; T.wear(sel, null); K.save.write(); }, { r: 60 });
      pick(C.me);
      K.hintOnce('necklace', 'Tap a princess. Then pick a shape and a color for her chew necklace. Chewing on it helps her feel calm.');
    },
  };

  /* ---------- car ride, all together ---------- */
  const car = (color, looks, pet) => `<ellipse cx="0" cy="8" rx="${90 + looks.length * 40}" ry="13" fill="#5a3d7a" opacity=".16"/>
    ${looks.map((l, i) => `<g transform="translate(${(i - (looks.length - 1) / 2) * 92 - 10} -108) scale(.56)">${A.princessHead(l)}</g>`).join('')}
    ${pet ? `<g transform="translate(${-(looks.length * 46) - 24} -60) scale(.5)">${A.pet(pet.type, pet.color)}</g>` : ''}
    <path d="M${-(70 + looks.length * 46)} -28 Q${-(72 + looks.length * 46)} -80 ${-(40 + looks.length * 46)} -82 H${40 + looks.length * 46} Q${78 + looks.length * 46} -78 ${76 + looks.length * 46} -28 Q${76 + looks.length * 46} -8 ${56 + looks.length * 46} -8 H${-(54 + looks.length * 46)} Q${-(70 + looks.length * 46)} -8 ${-(70 + looks.length * 46)} -28Z" fill="${color}" stroke="${K.shade(color, -0.25)}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M${-(40 + looks.length * 46)} -54 H${50 + looks.length * 46}" stroke="${K.shade(color, 0.45)}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="${70 + looks.length * 46}" cy="-44" r="9" fill="#fff6b0" stroke="#e6b84a" stroke-width="2"/>
    ${[-1, 1].map((k) => `<g transform="translate(${k * (30 + looks.length * 36)} -6)"><circle r="26" fill="#5a4a6a"/><circle r="11" fill="#fff"/><g class="whl"><path d="M-11 0 H11 M0 -11 V11" stroke="#c9b8de" stroke-width="3"/></g></g>`).join('')}`;
  K.scenes.trip = {
    enter(root) {
      const v = T.view(), S = K.save.data, cs = v.tall ? 1.05 : 0.62;
      const RY = v.tall ? v.Y(0.66) : 600, RH = v.tall ? 190 : 110;
      T.bg(root, `${A.hills(RY - RH - 60)}${A.groundRect(RY - RH - 54)}<rect x="-900" y="${RY - RH}" width="3000" height="${RH * 2}" fill="#9a93b5"/><rect x="-900" y="${RY - RH}" width="3000" height="10" fill="#fff" opacity=".7"/><rect x="-900" y="${RY + RH - 10}" width="3000" height="10" fill="#fff" opacity=".7"/>`);
      const sun = K.g(A.sun(), root, { transform: `translate(1000 ${v.top + (v.tall ? 240 : 110)}) scale(${v.tall ? 1.3 : 0.8})` });
      K.tap(sun, () => { T.word(v, 'sun', 1000, v.top + 260); K.audio.sfx('chime'); });
      const dash = K.el('path', { d: `M-400 ${RY} H1700`, stroke: '#fff', 'stroke-width': 12, 'stroke-dasharray': '70 70', opacity: 0.85 }, root);
      const far = K.g('', root);
      T.back(root, v);
      const WORDS = ['farm', 'bridge', 'lake', 'town', 'zoo', 'beach', 'forest', 'school', 'market', 'river', 'mountain', 'library', 'airport', 'museum', 'bakery'];
      const sign = (w) => `<rect x="-8" y="-150" width="16" height="150" fill="url(#gWood)"/><rect x="${-(w.length * 17 + 24)}" y="-230" width="${w.length * 34 + 48}" height="96" rx="16" fill="#fff" stroke="#7fd8a8" stroke-width="8"/><text y="-164" text-anchor="middle" font-size="56" fill="#3f7a5a">${w}</text>`;
      const hut = (c) => `<path d="M-70 0 V-90 H70 V0Z" fill="#fff3c9" stroke="#e6b84a" stroke-width="4"/><path d="M-90 -86 L0 -160 L90 -86Z" fill="${c}" stroke="${K.shade(c, -0.25)}" stroke-width="4" stroke-linejoin="round"/><rect x="-18" y="-56" width="36" height="56" rx="4" fill="#c9a6ff"/><rect x="30" y="-66" width="28" height="28" fill="#9fd2ff" stroke="#fff" stroke-width="3"/>`;
      const objs = [], GAP = v.tall ? 560 : 420, N = 6, baseY = RY - RH - 14;
      const fresh = (o) => {
        const k = Math.random();
        o.word = k < 0.45 ? K.pick(WORDS) : '';
        o.g.innerHTML = o.word ? sign(o.word) : k < 0.75 ? A.tree(K.irand(0, 1), 1) : hut(K.pick(['#ff8fc0', '#9fd2ff', '#c9a6ff', '#ffb38a']));
      };
      for (let i = 0; i < N; i++) {
        const o = { x: 200 + i * GAP, g: K.g('', far) }; fresh(o); objs.push(o);
        K.tap(o.g, () => { if (o.word) { T.word(v, o.word, K.clamp(o.x, 200, 1000), baseY - 330 * cs); K.audio.sfx('chime'); } else K.audio.sfx('pop'); });
      }
      const pets = K.pets.list(), groups = [[0, 1, 2], [3, 4], [5, 6]].map((gI) => gI.filter((i) => S.looks[i]));
      // she picks each car's color (a tap moves it to the next one); Sparkle and the pets that do not fit in a car ride in the pet wagon
      const TR = T.state('trip', { cols: [0, 5, 6] }), cars = [];
      if (!Array.isArray(TR.cols)) TR.cols = [0, 5, 6];
      const rest = pets.filter((p, i) => i > 2 || !groups[i] || !groups[i].length).slice(0, 6), hw = 150 + rest.length * 32;
      const wagon = K.g(`<g class="in"><ellipse cy="8" rx="${hw + 10}" ry="12" fill="#5a3d7a" opacity=".16"/><g transform="translate(${hw - 100} -50) scale(.52)">${A.unicorn(S.unicorn)}</g>
        ${rest.map((p, i) => `<g transform="translate(${-hw + 46 + i * 64} -50) scale(.5)">${A.pet(p.type, p.color)}</g>`).join('')}
        <rect x="${-hw}" y="-52" width="${hw * 2}" height="44" rx="14" fill="#ffd166" stroke="#e6a52e" stroke-width="5"/><path d="M${-hw + 16} -30 H${hw - 16}" stroke="#fff3c9" stroke-width="5" stroke-linecap="round"/>
        ${[-1, 1].map((k) => `<g transform="translate(${k * (hw - 56)} -6)"><circle r="24" fill="#5a4a6a"/><circle r="10" fill="#fff"/><g class="whl"><path d="M-10 0 H10 M0 -10 V10" stroke="#c9b8de" stroke-width="3"/></g></g>`).join('')}</g>`, root);
      cars.push({ g: wagon, x: 600, y: RY - RH * 0.45, ph: 5, s: 0.85 });
      K.tap(wagon, () => { K.audio.sfx('neigh'); K.replay(wagon.firstChild, 'pop', 400); T.word(v, 'pet wagon', 600, RY - RH * 0.45 - 260 * cs, { size: v.tall ? 60 : 44 }); });
      groups.forEach((gI, k) => {
        if (!gI.length) return;
        const x = [250, 640, 990][k], y = RY + (k === 1 ? RH * 0.55 : RH * 0.15), col = () => T.COL[(TR.cols[k] || 0) % T.COL.length];
        const draw = () => car(col()[1], gI.map((i) => S.looks[i]), pets[k]);
        const g = K.g(`<g class="in">${draw()}</g>`, root);
        cars.push({ g, x, y, ph: k * 2 });
        K.tap(g, () => { TR.cols[k] = ((TR.cols[k] || 0) + 1) % T.COL.length; K.save.write(); g.firstChild.innerHTML = draw(); K.audio.sfx('honk'); K.replay(g.firstChild, 'pop', 400); T.word(v, `${col()[0]} car`, K.clamp(x, 300, 900), y - 260 * cs, { size: v.tall ? 60 : 44 }); });
      });
      let go = false, sp = 0, off = 0, miles = 0, dist = 0;
      const milesG = K.g('', root, { transform: `translate(600 ${v.tall ? v.top + 70 : 112})`, 'pointer-events': 'none' });
      const showMiles = () => { milesG.innerHTML = A.label(miles === 1 ? '1 mile' : `${miles} miles`, v.tall ? 46 : 30); };
      showMiles();
      const by = v.tall ? v.bot - 180 : 735;
      const pedal = K.g(`<circle r="${v.tall ? 100 : 56}" cy="6" fill="#5fae80" opacity=".7"/><circle r="${v.tall ? 100 : 56}" fill="#7fd8a8" stroke="#fff" stroke-width="6"/><text y="${v.tall ? 22 : 13}" text-anchor="middle" font-size="${v.tall ? 64 : 38}" fill="#fff">GO</text>`, root, { transform: `translate(${v.tall ? 420 : 500} ${by})`, class: 'btn' });
      K.drag(pedal, { start: () => { go = true; }, end: () => { go = false; }, tap: () => { go = false; } });
      T.btn(root, v, v.tall ? 780 : 700, by, `<path d="M-26 -12 H-6 L18 -30 V30 L-6 12 H-26Z" fill="#ffd166" stroke="#e6a52e" stroke-width="4" stroke-linejoin="round"/><path d="M28 -14 Q38 0 28 14" stroke="#e6a52e" stroke-width="5" fill="none" stroke-linecap="round"/>`, '', () => { K.audio.sfx('honk'); cars.forEach((c) => K.replay(c.g.firstChild, 'pop', 400)); }, { r: v.tall ? 78 : 46 });
      K.every((dt) => {
        sp += ((go ? (v.tall ? 760 : 520) : 0) - sp) * Math.min(1, dt * 2.2);
        off = (off + sp * dt) % 140; dash.setAttribute('stroke-dashoffset', off.toFixed(1));
        dist += sp * dt;
        if (dist > 2400) { dist -= 2400; miles++; showMiles(); K.audio.sfx('chime'); if (miles % 5 === 0) K.voice.say(`${miles} miles!`); }
        objs.forEach((o) => { o.x -= sp * dt; if (o.x < -260) { o.x += N * GAP; fresh(o); } K.place(o.g, o.x, baseY, cs * 1.2); });
        cars.forEach((c) => { c.ph += dt * (sp > 40 ? 9 : 2); K.place(c.g, c.x, c.y + (sp > 40 ? Math.sin(c.ph) * 3 : 0), cs * (c.s || 1)); });
      });
      K.hintOnce('trip', 'Hold the green GO button to drive. Tap the signs to read them! Tap a car to change its color.');
    },
  };
})();
