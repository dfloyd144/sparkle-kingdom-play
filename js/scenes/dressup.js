/* The character maker (the "dress up" bubble): pick anyone in the kingdom and change how she or he looks, part by part.
   Seven princesses, the Queen, the King and Sparkle. Each choice shows its word and says it.
   Princess looks live in save.looks, the King and Queen in save.royals, Sparkle's coat and horn in save.unicorn. */
(function () {
  const A = K.art, D = K.data;
  const G = (hex, kind) => K.look.fill(hex, kind);
  let uid = 0;
  const crop = (art, cx, cy, s, r = 40) => { const id = 'mk' + (uid++ % 400); return `<clipPath id="${id}"><circle r="${r}"/></clipPath><g clip-path="url(#${id})"><g transform="scale(${s}) translate(${-cx} ${-cy})">${art}</g></g>`; };
  const NONE = '<circle r="24" fill="none" stroke="#c9b8e6" stroke-width="6"/><path d="M-17 17 L17 -17" stroke="#c9b8e6" stroke-width="6" stroke-linecap="round"/>';
  const sw = (hex) => `<circle r="32" fill="${G(hex, 'b')}" stroke="#fff" stroke-width="3"/>`;
  const lockOf = (h) => (h.rainbow ? 'url(#gHairRb)' : G(h.hex, 'v'));
  const hairSw = (h) => `<path d="M-14 -34 C-40 -20 -10 0 -30 20 C-40 34 -20 40 0 34 C30 26 4 6 24 -10 C36 -22 20 -40 -14 -34Z" fill="${lockOf(h)}"/><path d="M-10 -24 C-22 -12 -6 2 -16 16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>`;
  const idx = (n) => Array.from({ length: n }, (_, i) => i);
  const head = (L, o, s = 0.8, cy = 10, cx = 0) => crop(A.princessHead(Object.assign({}, L, o)), cx, cy, s);
  const body = (L, o, s, cy) => crop(A.princess(Object.assign({}, L, o)), 0, cy, s);

  /* the parts of a princess (and the Queen). vals: what can be chosen; def: what a look means when it does not say */
  const P = {
    skin: { word: 'skin', vals: () => D.SKINS, name: (v) => D.SKIN_NAMES[D.SKINS.indexOf(v)] || 'skin', thumb: (v) => sw(v), def: (L) => L.skin },
    eyes: { word: 'eyes', vals: () => idx(4), name: (v) => D.EYE_NAMES[v], thumb: (v, L) => head(L, { eyes: v }, 1.5, 9, 19), def: () => 0 },
    eye: { word: 'eye color', vals: () => idx(D.EYE_COLORS.length), name: (v) => D.EYE_COLORS[v].name + ' eyes', thumb: (v) => `<circle r="30" fill="${G(D.EYE_COLORS[v].hex, 'ir')}" stroke="#fff" stroke-width="3"/><circle cy="2" r="12" fill="#22122f" data-flat="1"/><circle cx="-9" cy="-10" r="7" fill="#fff" data-flat="1"/>`, def: () => 0, color: (v) => D.EYE_COLORS[v].hex },
    lash: { word: 'lashes', vals: () => idx(3), name: (v) => D.LASH_NAMES[v], thumb: (v, L) => head(L, { lash: v }, 1.5, 9, 19), def: () => 0 },
    cheek: { word: 'cheeks', vals: () => idx(5), name: (v) => D.CHEEK_NAMES[v], thumb: (v, L) => head(L, { cheek: v }, 1.25, 26, 24), def: () => 0 },
    lip: { word: 'lips', vals: () => idx(D.LIP_COLORS.length), name: (v) => D.LIP_COLORS[v].name + ' lips', thumb: (v) => `<path d="M-24 -4 Q-11 -16 0 -7 Q11 -16 24 -4 Q0 20 -24 -4Z" fill="${G(D.LIP_COLORS[v].hex, 'v')}"/><path d="M-10 4 Q0 9 10 4" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>`, def: () => 0, color: (v) => D.LIP_COLORS[v].hex },
    style: { word: 'hair style', vals: () => idx(D.HAIR_NAMES.length), name: (v) => D.HAIR_NAMES[v], thumb: (v, L) => head(L, { style: v, crown: 8, bangs: undefined }, 0.36, 22), def: () => 0 },
    bangs: { word: 'fringe', vals: () => idx(D.BANG_NAMES.length), name: (v) => D.BANG_NAMES[v], thumb: (v, L) => head(L, { bangs: v, crown: 8 }, 0.62, -14), def: (L) => A.BANG_OF[L.style | 0] || 0 },
    hair: { word: 'hair color', lock: 'hair', vals: () => idx(D.HAIR_COLORS.length), name: (v) => D.HAIR_COLORS[v].name + ' hair', thumb: (v) => hairSw(D.HAIR_COLORS[v]), def: () => 0, color: (v) => D.HAIR_COLORS[v].hex },
    streak: { word: 'streaks', lock: 'hair', vals: () => [-1].concat(idx(D.HAIR_COLORS.length - 1)), name: (v) => (v < 0 ? 'no streaks' : D.HAIR_COLORS[v].name + ' streaks'), thumb: (v) => (v < 0 ? NONE : `<path d="M-16 -30 Q-28 0 -14 30 M2 -32 Q-8 0 4 32 M20 -30 Q10 0 22 30" stroke="${D.HAIR_COLORS[v].hex}" stroke-width="9" fill="none" stroke-linecap="round"/>`), def: () => -1 },
    dress: { word: 'dresses', lock: 'dress', vals: () => idx(D.DRESS_NAMES.length), name: (v) => D.DRESS_NAMES[v], thumb: (v, L) => `<g transform="translate(0 6) scale(.62)">${A.skirtOnly(v, L.color, L.trim)}</g>`, def: () => 0 },
    color: { word: 'dress color', lock: 'color', vals: () => idx(D.DRESS_COLORS.length), name: (v) => D.DRESS_COLORS[v].name, thumb: (v) => sw(D.DRESS_COLORS[v].hex), def: () => 0, color: (v) => D.DRESS_COLORS[v].hex },
    trim: { word: 'second color', lock: 'color', vals: () => [-1].concat(idx(D.DRESS_COLORS.length)), name: (v) => (v < 0 ? 'matching' : D.DRESS_COLORS[v].name + ' trim'), thumb: (v, L) => (v < 0 ? sw(K.shade(D.DRESS_COLORS[(L.color | 0) % D.DRESS_COLORS.length].hex, 0.52)) + '<path d="M-10 0 l7 8 l13 -16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : sw(D.DRESS_COLORS[v].hex)), def: () => -1 },
    sleeve: { word: 'sleeves', vals: () => idx(4), name: (v) => D.SLEEVE_NAMES[v], thumb: (v, L) => body(L, { sleeve: v, wings: 0 }, 0.86, -98), def: () => 0 },
    wings: { word: 'wings', vals: () => idx(4), name: (v) => D.WING_NAMES[v], thumb: (v, L) => (v ? body(L, { wings: v }, 0.38, -112) : NONE), def: (L) => (L.dress === 4 ? 1 : 0) },
    crown: { word: 'crowns', lock: 'crown', vals: () => idx(D.CROWN_NAMES.length).filter((v) => v !== 5 || (K.save.data.hands && K.save.data.hands.crown)), name: (v) => D.CROWN_NAMES[v], thumb: (v) => (v === 8 ? NONE : `<g transform="scale(.75)">${A.crownOnly(v)}</g>`), def: () => 0 },
    glasses: { word: 'glasses', vals: () => idx(4), name: (v) => D.GLASSES_NAMES[v], thumb: (v, L) => (v ? head(L, { glasses: v }, 0.74, 8) : NONE), def: () => 0 },
    ear: { word: 'earrings', vals: () => idx(4), name: (v) => D.EAR_NAMES[v], thumb: (v, L) => (v ? head(L, { ear: v, style: 8, crown: 8 }, 1.3, 14, -34) : NONE), def: () => 0 },
  };
  const GROUPS_P = [
    { word: 'face', icon: (L) => head(L, { crown: 8 }, 0.74, 8), keys: ['skin', 'eyes', 'eye', 'lash', 'cheek', 'lip'] },
    { word: 'hair', icon: () => A.icons.hair, keys: ['style', 'bangs', 'hair', 'streak'] },
    { word: 'clothes', icon: () => A.icons.dress, keys: ['dress', 'color', 'trim', 'sleeve', 'wings'] },
    { word: 'extras', icon: () => A.icons.crown, keys: ['crown', 'glasses', 'ear'] },
  ];
  /* the King */
  const KP = {
    skin: P.skin,
    hair: { word: 'hair color', vals: () => idx(D.HAIR_COLORS.length - 1), name: (v) => D.HAIR_COLORS[v].name + ' hair', thumb: (v) => hairSw(D.HAIR_COLORS[v]), def: () => 1, color: (v) => D.HAIR_COLORS[v].hex },
    beard: { word: 'beard', vals: () => idx(3), name: (v) => D.BEARD_NAMES[v], thumb: (v, L) => crop(A.king(Object.assign({}, L, { beard: v })), 0, -150, 0.72), def: () => 0 },
    color: { word: 'coat color', vals: () => idx(D.KING_COLORS.length), name: (v) => D.KING_COLORS[v].name, thumb: (v) => sw(D.KING_COLORS[v].hex), def: () => 0, color: (v) => D.KING_COLORS[v].hex },
    eye: P.eye,
  };
  const GROUPS_K = [{ word: 'the King', icon: (L) => crop(A.king(L), 0, -168, 0.62), keys: ['skin', 'hair', 'beard', 'color', 'eye'] }];
  /* Sparkle */
  const UP = {
    coat: { word: 'coat', vals: () => idx(D.UNI_COATS.length), name: (v) => D.UNI_COATS[v].name + ' coat', thumb: (v) => sw(D.UNI_COATS[v].hex), def: () => 0, color: (v) => (v ? D.UNI_COATS[v].hex : null) },
    horn: { word: 'horn', vals: () => idx(D.UNI_HORNS.length), name: (v) => D.UNI_HORNS[v].name + ' horn', thumb: (v) => `<path d="M-12 30 Q2 -6 12 -34 Q16 0 12 30Z" fill="${G(D.UNI_HORNS[v].hex, 'h')}" stroke="${K.shade(D.UNI_HORNS[v].hex, -0.25)}" stroke-width="2" stroke-linejoin="round"/><path d="M-7 16 Q2 12 11 18 M-2 0 Q5 -4 11 2 M4 -16 Q8 -19 12 -14" stroke="#fff" stroke-width="3" fill="none" opacity=".85" stroke-linecap="round"/>`, def: () => 0, color: (v) => D.UNI_HORNS[v].hex },
  };

  K.scenes.dressup = {
    enter(root, opts = {}) {
      const S = K.save.data, T = K.town, v = T.view(), tall = v.tall;
      if (!S.royals || typeof S.royals !== 'object') S.royals = {};
      K.hintOnce('maker', 'This is the character maker! Tap a face to pick who to change. Then pick a part, like hair or eyes, and tap the one you like. You can change the Queen, the King and the unicorn too!');

      /* ---------- who ---------- */
      const CH = S.looks.map((l, i) => ({ kind: 'p', i, name: () => S.names[i], look: () => S.looks[i], parts: P, groups: GROUPS_P, art: (L) => A.princess(L), face: (L) => A.princessHead(L) }));
      const royal = (who, parts, groups, art, face, name) => ({ kind: who[0], name: () => name, look: () => { if (!S.royals[who]) S.royals[who] = K.royal(who); return S.royals[who]; }, parts, groups, art, face });
      CH.push(royal('queen', P, GROUPS_P, (L) => A.queen(L), (L) => A.princessHead(L), 'the Queen'));
      CH.push(royal('king', KP, GROUPS_K, (L) => A.king(L), (L) => `<g transform="translate(0 168)">${A.king(L)}</g>`, 'the King'));
      CH.push({ kind: 'u', name: () => S.unicorn.name, look: () => S.unicorn, parts: UP, groups: [{ word: S.unicorn.name, icon: () => A.icons.heart, keys: ['coat', 'horn'] }], art: (L) => A.unicorn(L), face: (L) => `<g transform="translate(-150 330) scale(1.15)">${A.unicorn(L)}</g>` });
      let who = K.clamp(S.cur, 0, S.looks.length - 1), grp = 0, part = 0;
      const C = () => CH[who], L = () => C().look();
      const before = {};                                     // how each one looked when she came in, for "put back"
      const keep = () => { if (!before[who]) before[who] = JSON.stringify(L()); };

      /* ---------- room ---------- */
      const PX = tall ? 600 : 452, PY = tall ? v.bot - 990 : 724, PS = tall ? K.clamp((PY - v.top - 340) / 262, 2.1, 3.3) : 1.8;
      let hearts = '';
      for (let x = -870; x < 2100; x += 150) for (let y = v.top - 260; y < PY - 120; y += 150) hearts += `<path d="${A.heart(0.7)}" transform="translate(${x + ((Math.round((y - v.top) / 150) % 2 + 2) % 2) * 75} ${y})" fill="#ffc2dc" opacity=".5" data-flat="1"/>`;
      const mTop = tall ? v.top + 296 : 138, mw = tall ? 300 : 178, mh = PY - 100 - mTop - mw;   // the mirror fills the room between the faces and the floor
      K.g(`<rect x="-900" y="-1500" width="3000" height="${PY + 1400}" fill="#ffe1ef"/>${hearts}
        <rect x="-900" y="${PY - 100}" width="3000" height="3000" fill="#f3d3ea"/><path d="M-900 ${PY - 100} H2100" stroke="#fff" stroke-width="10"/>
        <path d="M${PX - mw - 18} ${PY - 100} V${PY - 100 - mh} A${mw + 18} ${mw + 18} 0 0 1 ${PX + mw + 18} ${PY - 100 - mh} V${PY - 100}Z" fill="url(#gGold)"/>
        <path d="M${PX - mw} ${PY - 100} V${PY - 100 - mh} A${mw} ${mw} 0 0 1 ${PX + mw} ${PY - 100 - mh} V${PY - 100}Z" fill="${G('#dff1ff', 'v')}"/>
        <path d="M${PX - mw * 0.6} ${PY - 100 - mh * 0.5} l${mw * 0.7} ${-mh * 0.6} M${PX - mw * 0.5} ${PY - 100 - mh * 0.2} l${mw * 0.95} ${-mh * 0.8}" stroke="#fff" stroke-width="${16 * PS * 0.5}" stroke-linecap="round" opacity=".6" class="twinkle"/>
        <path d="${A.heart(2 * PS * 0.55)}" transform="translate(${PX} ${PY - 100 - mh - mw - 4})" fill="${G('#ff7fb2', 'b')}" stroke="#fff" stroke-width="4"/>
        <ellipse cx="${PX}" cy="${PY}" rx="${170 * PS * 0.9}" ry="${34 * PS * 0.9}" fill="${G('#ffd1e8', 'v')}" stroke="#ffb3d4" stroke-width="5"/><ellipse cx="${PX}" cy="${PY}" rx="${130 * PS * 0.9}" ry="${22 * PS * 0.9}" fill="#ffe6f3"/>`, root);

      const actorsG = K.g('', root);
      const act = new K.Actor(actorsG, PX, PY, PS, 'princess');
      const show = () => {
        const u = C().kind === 'u';
        act.s = PS * (u ? 0.62 : 1); act.x = PX - (u ? 20 * PS : 0); act.place();
        act.anim.innerHTML = C().art(L());
      };
      K.tap(act.root, () => {
        act.happy(1600); act.play('a-twirl', 900); K.audio.sfx('sparkle');
        K.fx.sparkle(PX, PY - 140 * PS, { n: 18, spread: 180 });
        K.voice.say(K.pick(['So pretty!', 'Twirl, twirl!', 'You look beautiful!', 'What a lovely look!', 'Sparkly!']));
      });

      /* ---------- layout ---------- */
      const whoXY = (k) => (tall ? [600 + ((k % 5) - 2) * 228, v.top - 36 + Math.floor(k / 5) * 184] : [58 + (k % 2) * 106, 172 + Math.floor(k / 2) * 104]);
      const WR = tall ? 70 : 36;
      const grpXY = (k, n) => (tall ? [600 + (k - (n - 1) / 2) * 236, v.bot - 858] : [980 + (k - (n - 1) / 2) * 100, 168]);
      const GR = tall ? 66 : 42;
      const partXY = (k, n) => (tall ? [600 + (k - (n - 1) / 2) * 184, v.bot - 667] : [980 + (k - (n - 1) / 2) * 68, 258]);
      const PR = tall ? 62 : 31;
      const optXY = (k) => (tall ? [108 + (k % 7) * 164, v.bot - 476 + Math.floor(k / 7) * 168] : [824 + (k % 4) * 104, 372 + Math.floor(k / 4) * 98]);
      const OR = tall ? 74 : 45;

      const whoG = K.g('', root), grpG = K.g('', root), partG = K.g('', root), optG = K.g('', root);
      const disc = (r, sel) => `<ellipse cy="${(r * 0.14).toFixed(1)}" rx="${(r * 1.08).toFixed(1)}" ry="${(r * 1.06).toFixed(1)}" fill="#6a3d8f" opacity=".28"/><circle class="ring" r="${r}" fill="url(#${sel ? 'gBtnGold' : 'gBtn'})" stroke="${sel ? '#ff6fae' : '#fff'}" stroke-width="${sel ? 7 : 4}"/>`;
      const tile = (parent, x, y, r, sel, art, fn, label, lsize, extra = '') => {
        const g = K.g(`<g class="inner">${disc(r, sel)}<g transform="scale(${(r / 52).toFixed(3)})">${art}</g>${extra}${label ? `<g transform="translate(0 ${r + lsize * 1.05})">${A.label(label, lsize)}</g>` : ''}</g>`, parent, { class: 'btn', transform: `translate(${x} ${y})` });
        K.tap(g, () => { K.audio.sfx('tap'); fn(); });
        return g;
      };
      function drawWho() {
        whoG.innerHTML = '';
        CH.forEach((c, k) => {
          const [x, y] = whoXY(k), me = c.kind === 'p' && c.i === S.cur;
          tile(whoG, x, y, WR, k === who, crop(c.face(c.look()), 0, c.kind === 'u' ? 0 : 6, 0.5, 46), () => pickWho(k), tall ? c.name() : c.name().replace('the ', ''), tall ? 26 : 17,
            me ? `<g transform="translate(${WR * 0.72} ${-WR * 0.72}) scale(${tall ? 1 : 0.8})"><path d="${A.star(17)}" fill="url(#gGold)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>` : '');
        });
      }
      function drawGroups() {
        grpG.innerHTML = '';
        const gs = C().groups;
        if (gs.length < 2) return;
        gs.forEach((g, k) => { const [x, y] = grpXY(k, gs.length); tile(grpG, x, y, GR, k === grp, `<g transform="scale(.82)">${g.icon(L())}</g>`, () => { grp = k; part = 0; K.voice.say(g.word); drawGroups(); drawParts(); drawOptions(true); }, tall ? g.word : '', 30); });
      }
      const curKeys = () => C().groups[grp].keys;
      const curPart = () => C().parts[curKeys()[part]];
      const valueOf = (key) => { const f = C().parts[key], x = L()[key]; return x === undefined || x === null ? f.def(L()) : x; };
      function drawParts() {
        partG.innerHTML = '';
        const keys = curKeys();
        keys.forEach((key, k) => {
          const f = C().parts[key], [x, y] = partXY(k, keys.length);
          tile(partG, x, y, PR, k === part, `<g transform="scale(.8)">${f.thumb(valueOf(key), L())}</g>`, () => { part = k; K.voice.say(f.word); drawParts(); drawOptions(true); }, tall ? f.word : '', 24);
        });
      }
      function drawOptions(pop) {
        optG.innerHTML = '';
        const key = curKeys()[part], f = curPart(), now = valueOf(key), look = L();
        f.vals().forEach((val, k) => {
          const [x, y] = optXY(k);
          const locked = f.lock && val >= 0 && K.shop.isLocked(f.lock, val);
          const g = tile(optG, x, y, OR, val === now, f.thumb(val, look), () => choose(key, val), '', 0, locked ? K.shop.badge(f.lock, val, OR * 0.8) : '');
          if (pop) { g.firstChild.classList.add('pop-in'); g.firstChild.style.animationDelay = `${k * 0.02}s`; }   // only when a new set of choices comes in
        });
        if (!tall) K.g(A.label(f.word, 18), optG, { transform: `translate(980 308)`, 'pointer-events': 'none' });
      }
      const wordAt = () => (tall ? [600, mTop + 90] : [PX, 176]);
      function changed(text, color) {
        K.save.write();
        show(); act.happy(1200); act.play('a-twirl', 900);
        K.audio.sfx('sparkle'); K.fx.sparkle(PX, PY - 150 * PS, { n: 18, spread: 150 * PS * 0.6 });
        const [wx, wy] = wordAt();
        if (text) T.word(v, text, wx, wy, { size: tall ? 70 : 44 });
        drawWho(); drawGroups(); drawParts(); drawOptions();
        if (C().kind === 'p') K.emit('dress', K.me());
      }
      function choose(key, val) {
        const f = C().parts[key];
        if (f.lock && val >= 0 && K.shop.isLocked(f.lock, val)) return K.shop.ask(f.lock, val, () => { drawOptions(); choose(key, val); });
        keep();
        L()[key] = val;
        changed(f.name(val));
      }
      function pickWho(k) {
        if (k === who) { act.happy(); act.play('a-hop', 450); K.voice.say(C().name()); return; }
        who = k; grp = 0; part = 0;
        if (C().kind === 'p') { S.cur = C().i; K.save.write(); }   // picking a princess makes her the one you play, as it always has
        K.fx.poof(PX, PY - 120 * PS);
        show(); act.happy(1400); act.play('a-jump', 700);
        const [wx, wy] = wordAt();
        T.word(v, C().name(), wx, wy, { size: tall ? 70 : 44, sayText: C().kind === 'p' ? `Princess ${C().name()}` : C().name() });
        drawWho(); drawGroups(); drawParts(); drawOptions(true); drawBar();
      }
      function surprise() {
        keep();
        const c = C(), look = L();
        const free = (key) => { const f = c.parts[key]; return K.pick(f.vals().filter((val) => !(f.lock && val >= 0 && K.shop.isLocked(f.lock, val)))); };
        const keys = c.kind === 'u' ? ['coat', 'horn'] : c.kind === 'k' ? ['hair', 'beard', 'color'] : ['dress', 'color', 'style', 'hair', 'crown', 'sleeve', 'eye'];
        keys.forEach((key) => { look[key] = free(key); });
        if (c.parts === P) { look.bangs = undefined; delete look.bangs; look.trim = Math.random() < 0.5 ? -1 : free('trim'); look.wings = Math.random() < 0.6 ? undefined : K.irand(1, 3); if (look.wings === undefined) delete look.wings; look.cheek = K.pick([0, 0, 1, 2, 3]); look.glasses = K.pick([0, 0, 0, 1, 2, 3]); look.streak = Math.random() < 0.7 ? -1 : free('streak'); }
        K.audio.sfx('swoosh'); K.fx.poof(PX, PY - 120 * PS);
        changed('magic');
        K.voice.say('Magic surprise!');
      }
      function putBack() {
        if (!before[who]) { K.voice.say('Nothing to put back yet.'); return; }
        const old = JSON.parse(before[who]), look = L();
        Object.keys(look).forEach((key) => { if (!(key in old) && (C().parts[key])) delete look[key]; });
        Object.keys(C().parts).forEach((key) => { if (key in old) look[key] = old[key]; });
        delete before[who];
        K.fx.poof(PX, PY - 120 * PS);
        changed('put back');
      }
      const barG = K.g('', root);
      function drawBar() {
        barG.innerHTML = '';
        const list = [[A.icons.wand, 'surprise', surprise, 'url(#gBtnLilac)'], [A.icons.arrowL, 'put back', putBack, 'url(#gBtnMint)']];
        list.forEach(([icon, word, fn, fill], k) => {
          const [x, y] = tall ? [600 + (k - (list.length - 1) / 2) * 230, v.bot - 150] : [716, 318 + k * 126];
          T.btn(barG, v, x, y, icon, word, fn, { r: tall ? 62 : 38, fill });
        });
      }
      show(); drawWho(); drawGroups(); drawParts(); drawOptions(); drawBar();
    },
  };
})();
