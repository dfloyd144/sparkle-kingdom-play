/* The look ("soft 3D toy"): every flat colour shape gets soft light and shade, and one sheet of light sits over the stage.
   It works on the markup as it goes into the page, so each place gets the look without being redrawn by hand.
   Art that is drawn by hand for the look asks for its shading with K.look.fill(colour, kind).
   Grown-up corner > "Simpler pictures" turns the shading off (settings.plain) for a slow phone.
   Three things keep it quick: small shapes stay flat (their shading could not be seen), still scenery is kept as a
   picture (K.look.freeze), and a speed watch lightens the look by itself on a device that draws slowly (K.look.level). */
(function () {
  const L = (K.look = {});
  /* How much of the look this device gets: 2 = all of it, 1 = lighter (no big soft gradients, no sheet of light),
     0 = flat colours. The game times its own drawing and steps down by itself on a slow device (see the watch below).
     That choice is kept on the device, not in the saved game, because a saved game can move to another device. */
  const DEV_KEY = 'sparkle-kingdom-device-v1';
  let dev = {};
  try { dev = JSON.parse(localStorage.getItem(DEV_KEY)) || {}; } catch (e) { dev = {}; }
  const keep = () => { try { localStorage.setItem(DEV_KEY, JSON.stringify(dev)); } catch (e) { /* private mode: it is measured again next time */ } };
  const plain = () => !!(K.save && K.save.data && K.save.data.settings && K.save.data.settings.plain);
  let force = -1;
  L.level = () => (force >= 0 ? force : plain() ? 0 : dev.look === 0 || dev.look === 1 ? dev.look : 2);
  /** Draw something with flat colours whatever the look is (a field of several hundred blades of grass, say). */
  L.plainly = (fn) => { const was = force; force = 0; try { return fn(); } finally { force = was; } };
  L.on = () => L.level() > 0;
  L.full = () => L.level() > 1;
  L.auto = () => (dev.look === 0 || dev.look === 1 ? dev.look : 2);          // what the speed watch chose (2 = nothing taken away)
  L.reset = () => { delete dev.look; keep(); L.apply(); };
  L.apply = () => { const b = document.body, n = L.level(); b.classList.toggle('plain', n === 0); b.classList.toggle('lite', n === 1); };

  const rgb = (hex) => { let c = hex.slice(1); if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2]; const n = parseInt(c, 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const hexOf = (a) => '#' + ((1 << 24) + (Math.round(a[0]) << 16) + (Math.round(a[1]) << 8) + Math.round(a[2])).toString(16).slice(1);
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const lum = (a) => (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) / 255;
  const WARM = [255, 251, 232];
  const light = (a, t) => mix(a, WARM, t);                                            // toward warm sunlight
  const dark = (a, t) => mix(a, [a[0] * 0.5, a[1] * 0.44, a[2] * 0.7], t);            // toward a cool violet shade
  const vivid = (a, k) => { const l = (a[0] + a[1] + a[2]) / 3; return a.map((v) => Math.max(0, Math.min(255, l + (v - l) * k))); };
  L.light = (hex, t) => hexOf(light(rgb(hex), t));
  L.dark = (hex, t) => hexOf(dark(rgb(hex), t));
  L.lum = (hex) => lum(rgb(hex));
  /** The colour a shaded fill has near its lower edge (null when it is not one of the look's own fills). */
  L.low = (fill) => { const m = /^url\(#k(?:sk|dr|s|b|v|h|d)([0-9a-f]{6})\)$/.exec(fill || ''); if (!m) return null; const c = vivid(rgb('#' + m[1]), 1.1); return hexOf(mix(c, dark(c, 0.26), 0.7)); };

  /* kinds of shading: [tag, geometry, stops(base) -> [[offset, colour, opacity?]]] */
  const KINDS = {
    s: ['radialGradient', 'cx=".38" cy=".3" r=".8"', (c) => [[0, light(c, 0.34)], [0.55, c], [1, dark(c, 0.26)]]],
    b: ['radialGradient', 'cx=".36" cy=".27" r=".86"', (c) => [[0, light(c, 0.62)], [0.46, c], [1, dark(c, 0.42)]]],
    v: ['linearGradient', 'x1="0" y1="0" x2="0" y2="1"', (c) => [[0, light(c, 0.34)], [0.5, c], [1, dark(c, 0.3)]]],
    h: ['linearGradient', 'x1="0" y1="0" x2="1" y2="0"', (c) => [[0, light(c, 0.5)], [0.32, c], [1, dark(c, 0.4)]]],
    d: ['linearGradient', 'x1="0" y1="0" x2="1" y2="1"', (c) => [[0, light(c, 0.45)], [0.4, c], [1, dark(c, 0.36)]]],
    sk: ['radialGradient', 'cx=".4" cy=".36" r=".72"', (c) => [[0, light(c, 0.32)], [0.6, c], [1, mix(dark(c, 0.2), [235, 120, 110], 0.08)]]],
    ir: ['radialGradient', 'cx=".5" cy=".66" r=".62"', (c) => [[0, light(c, 0.4)], [0.6, c], [1, dark(c, 0.75)]]],
    dr: ['radialGradient', 'cx=".42" cy=".04" r="1.06"', (c) => [[0, light(c, 0.62)], [0.4, c], [0.84, dark(c, 0.3)], [1, dark(c, 0.5)]]],
    sh: ['radialGradient', 'cx=".5" cy=".5" r=".5"', (c) => [[0, c, 1], [0.55, c, 0.7], [1, c, 0]]],
    gl: ['radialGradient', 'cx=".5" cy=".5" r=".5"', (c) => [[0, c, 0.9], [1, c, 0]]],
  };
  const made = new Set();
  let defs = null;
  function ensure(hex, kind) {
    let c = hex.slice(1).toLowerCase();
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    const id = 'k' + kind + c;
    if (made.has(id)) return id;
    if (!defs) {
      const st = document.getElementById('stage');
      if (!st) return null;
      defs = document.getElementById('lookDefs') || st.insertBefore(document.createElementNS(K.NS, 'defs'), st.firstChild);
      defs.id = 'lookDefs';
    }
    const [tag, geo, stops] = KINDS[kind];
    const base = kind === 'sh' || kind === 'gl' ? rgb('#' + c) : vivid(rgb('#' + c), 1.1);
    const wrap = document.createElementNS(K.NS, 'g');
    rawSet.call(wrap, `<${tag} id="${id}" ${geo}>${stops(base).map(([o, col, a]) => `<stop offset="${o}" stop-color="${hexOf(col)}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</${tag}>`);
    defs.appendChild(wrap.firstChild);
    made.add(id);
    return id;
  }
  /** Shading for hand-drawn art: a paint reference, or the plain colour when the look is off. */
  L.fill = (hex, kind = 's') => {
    const n = L.level();
    if (kind === 'gl' && n < 2) return 'none';                                // big soft glows cost the most to draw
    if (!n || (kind === 'sh' && n < 2)) return hex;
    const id = ensure(hex, kind);
    return id ? `url(#${id})` : hex;
  };

  /* ---------- the pass over markup ---------- */
  const TAG = /<(path|circle|ellipse|rect|polygon)\b([^>]*?)(\/?)>/g;
  const FILL = /\sfill="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})"/;
  const num = (s, name) => { const m = new RegExp('\\s' + name + '="(-?[\\d.]+)"').exec(s); return m ? +m[1] : null; };
  /* a rough size from the markup alone: is this shape bigger than about 130 x 130? */
  const BIG = 17000;
  function big(tag, at) {
    if (tag === 'circle') { const r = num(at, 'r'); return r !== null && r * r * 4 > BIG; }
    if (tag === 'ellipse') { const a = num(at, 'rx'), b = num(at, 'ry'); return a !== null && b !== null && a * b * 4 > BIG; }
    if (tag === 'rect') return num(at, 'width') * num(at, 'height') > BIG;
    const d = /\s(?:d|points)="([^"]*)"/.exec(at);
    if (!d || /[HVAhva]/.test(d[1])) return false;                            // those commands do not come in pairs: leave it shaded
    const n = d[1].match(/-?\d*\.?\d+/g);
    if (!n || n.length < 4) return false;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i + 1 < n.length; i += 2) { const x = +n[i], y = +n[i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return (x1 - x0) * (y1 - y0) > BIG;
  }
  function one(m, tag, at, close) {
    const f = FILL.exec(at);
    if (!f || at.indexOf('data-flat') >= 0) return m;
    const op = num(at, 'opacity'), fo = num(at, 'fill-opacity');
    const a = (op === null ? 1 : op) * (fo === null ? 1 : fo);
    const c = rgb(f[1]);
    const lite = L.level() < 2;
    let kind = 's';
    if (tag === 'ellipse' && a <= 0.45 && lum(c) < 0.45) { if (lite) return m; kind = 'sh'; }   // contact shadows go soft at the edge
    else if (a <= 0.3) return m;                                             // faint highlights and hit areas stay as they are
    else if (tag === 'circle') { const r = num(at, 'r'); if (r !== null && r < 3.6) return m; }
    else if (tag === 'rect') {
      const w = num(at, 'width'), h = num(at, 'height');
      if (w === null || h === null || w < 7 || h < 7) return m;
      if (w >= 500 && h >= 260) return m;                                    // backdrops stay even, so two that meet show no seam
    }
    if (lite && big(tag, at)) return m;                                      // shading a big shape is what costs a slow device
    const id = ensure(f[1], kind);
    if (!id) return m;
    at = at.replace(FILL, ` fill="url(#${id})"`);
    if (kind === 's') {
      // the thin darker outline of the old flat look becomes a soft rim
      const s = /\sstroke="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})"/.exec(at);
      if (s && at.indexOf('stroke-opacity') < 0) { const sw = num(at, 'stroke-width'); if ((sw === null || sw <= 3.2) && lum(rgb(s[1])) < lum(c) + 0.02) at += ' stroke-opacity=".4"'; }
    }
    return `<${tag}${at}${close}>`;
  }
  const MASK = /<mask[\s\S]*?<\/mask>/g;
  L.paint = (html) => {
    if (html.indexOf('fill="#') < 0) return html;
    if (html.indexOf('<mask') < 0) return html.replace(TAG, one);
    const kept = [];
    return html.replace(MASK, (m) => { kept.push(m); return `<!--m${kept.length - 1}-->`; }).replace(TAG, one).replace(/<!--m(\d+)-->/g, (m, i) => kept[+i]);
  };

  /* every piece of SVG markup written into the page goes through the pass */
  const desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  const rawSet = desc.set;
  if (desc && desc.set && typeof SVGElement !== 'undefined') {
    Object.defineProperty(SVGElement.prototype, 'innerHTML', {
      configurable: true, enumerable: true,
      get() { return desc.get.call(this); },
      set(v) {
        if (typeof v !== 'string' || !v || !L.on()) return rawSet.call(this, v);
        v = L.paint(v);
        rawSet.call(this, v);
        if (v.indexOf('url(#k') >= 0) later(this);                            // its small shapes go flat on the next frame
      },
    });
  }
  /* ---------- small shapes stay flat ----------
     Shading on a small shape cannot be seen, but it costs as much to draw as on a big one, and most shapes in a
     place are small. So once markup is in the page and its real size is known (with the groups it sits in), the
     small ones go back to one flat colour. Eyes, soft shadows and glows are left alone. */
  const SMALL = 520, SMALL_LITE = 2300;                                        // area in stage units: about 23 x 23, and 48 x 48
  const small = () => (L.full() ? SMALL : SMALL_LITE);
  const TRIM = '[fill^="url(#k"]';
  const flatOf = (c) => hexOf(vivid(rgb('#' + c), 1.1));
  const grow = (n) => { const t = n.transform && n.transform.baseVal; let k = 1; if (t) for (let i = 0; i < t.numberOfItems; i++) { const m = t.getItem(i).matrix; k *= Math.abs(m.a * m.d - m.b * m.c); } return k; };
  function trim(root, memo, crowd) {
    const lim = small(), st = K.stage;
    const up = (n) => { if (!n || n === st || n.nodeType !== 1) return 1; let v = memo.get(n); if (v === undefined) { v = grow(n) * up(n.parentNode); memo.set(n, v); } return v; };
    for (const e of root.querySelectorAll(TRIM)) {
      const id = e.getAttribute('fill').slice(5, -1), kind = id.slice(1, -6);
      if (kind === 'ir' || kind === 'sh' || kind === 'gl') continue;
      let b;
      try { b = e.getBBox(); } catch (err) { continue; }
      if (!b.width && !b.height) continue;                                     // not drawn yet: nothing to measure
      if (b.width * b.height * grow(e) * up(e.parentNode) < lim) e.setAttribute('fill', flatOf(id.slice(-6)));
      else if (crowd) { const l = crowd.get(id); if (l) l.push(e); else crowd.set(id, [e]); }
    }
  }
  /* A crowd (wall tiles, floor squares: many shapes with one and the same shading) goes flat as well. Shading each
     of several hundred tiles is the most costly thing a place can ask for. Scenery that is about to be kept as a
     picture is left alone while the look is full: a picture costs the same however it is shaded. */
  const CROWD = 60;
  const pend = new Set();
  function flush() {
    const memo = new Map(), list = Array.from(pend), crowd = new Map();
    pend.clear();
    if (!L.on() || !K.stage) return;
    for (const e of list) { try { if (e.isConnected && K.stage.contains(e)) trim(e, memo, crowd); } catch (err) { /* leave it shaded */ } }
    const kept = L.full() ? queue.map((q) => q[0]) : [];
    for (const [id, els] of crowd) {
      if (els.length < CROWD) continue;
      const flat = flatOf(id.slice(-6));
      for (const e of els) if (e.getAttribute('fill') !== flat && !kept.some((g) => g.contains(e))) e.setAttribute('fill', flat);
    }
  }
  const later = (e) => { if (!pend.size && typeof requestAnimationFrame === 'function') requestAnimationFrame(flush); pend.add(e); };
  L.trim = (e) => { if (e) { pend.add(e); flush(); } };

  const SHAPE = { path: 1, circle: 1, ellipse: 1, rect: 1, polygon: 1 };
  const el0 = K.el;
  K.el = (tag, attrs, parent) => {
    if (attrs && SHAPE[tag] && typeof attrs.fill === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(attrs.fill) && L.on() && !(tag === 'rect' && +attrs.width >= 500)) {
      // shapes made one at a time are mostly sparkles and other little bits: only a big enough one is shaded
      const a = tag === 'rect' ? +attrs.width * +attrs.height : tag === 'circle' ? +attrs.r * +attrs.r * 4 : tag === 'ellipse' ? +attrs.rx * +attrs.ry * 4 : 0;
      const fx = K.layers && K.layers.fx, sparkle = fx && parent && (parent === fx || fx.contains(parent));
      const id = !sparkle && a >= small() && (L.full() || a <= BIG) ? ensure(attrs.fill, 's') : null;
      if (id) attrs = Object.assign({}, attrs, { fill: `url(#${id})` });
    }
    return el0(tag, attrs, parent);
  };

  /* one sheet of light over the stage: brighter toward the sun, a little darker in the corners */
  L.sheet = () => {
    const app = document.getElementById('app'), st = document.getElementById('stage');
    if (!app || !st || document.getElementById('lookFx')) return;
    const d = document.createElement('div');
    d.id = 'lookFx';
    app.insertBefore(d, st.nextSibling);
    L.apply();
  };

  /* ---------- still scenery is painted once and kept as a picture ----------
     A place draws every shape again for each frame of movement. Scenery that never moves (sky, ground, walls)
     is painted one time into a picture here, and after that only the picture is drawn. The parts of the group
     that move by themselves (anything with a CSS animation), any words, and whatever the caller names in `keep`
     stay as they are, on top. Only use it on a group that the place does not change afterwards.
     If a browser cannot make the picture, nothing changes: the drawing just stays as it was. */
  const frozen = [];
  L.stats = { kept: 0, fps: 0, by: {} };
  function markLive(g, keep) {
    g.querySelectorAll('[data-live]').forEach((e) => e.removeAttribute('data-live'));
    g.querySelectorAll('text,[class],[style]' + (keep ? ',' + keep : '')).forEach((e) => {
      if (e.tagName === 'text' || (keep && e.matches(keep)) || getComputedStyle(e).animationName !== 'none') e.setAttribute('data-live', '1');
    });
  }
  const LIVE = '[data-live]';
  /* The bottom picture of a place (its backdrop) is shown by the page itself, under the drawing, instead of being
     one more thing for the drawing to paint on every frame. It is moved along whenever the view moves. */
  const unders = [];
  let underBox = null, underKey = '';
  function placeUnder(force) {
    if (!unders.length) return;
    const m = K.stage.getScreenCTM();
    if (!m) return;
    const key = [m.a, m.d, m.e, m.f].join();
    if (key === underKey && !force) return;
    underKey = key;
    const o = underBox.getBoundingClientRect();
    for (const im of unders) {
      const [x0, y0, w, h, cw, ch] = im._box;
      im.style.transform = `translate(${(m.e + x0 * m.a - o.left).toFixed(2)}px,${(m.f + y0 * m.d - o.top).toFixed(2)}px) scale(${((w * m.a) / cw).toFixed(5)},${((h * m.d) / ch).toFixed(5)})`;
    }
  }
  /* Pictures are kept from one visit to the next (the castle screen is walked into again and again), so a place
     that has been painted once is light from its very first frame the next time. */
  const shelf = new Map();
  const hash = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + '.' + t.length.toString(36); };
  const toss = (k, r) => { if (r.url) URL.revokeObjectURL(r.url); if (r.cv) r.cv.width = r.cv.height = 0; shelf.delete(k); };
  function shelve(key, rec) {
    shelf.set(key, rec);
    let cvs = 0;
    for (const r of shelf.values()) if (r.cv) cvs++;
    for (const [k, r] of shelf) {                                              // oldest first
      if (shelf.size <= 140 && cvs <= 3) break;
      if (r.n || r === rec) continue;
      if (r.cv) { if (cvs > 3) { cvs--; toss(k, r); } } else if (shelf.size > 140) toss(k, r);
    }
  }
  const making = new Map();                                                   // pictures being painted now -> who else is waiting for the same one
  const drop = (im, rec) => { im.remove(); const u = unders.indexOf(im); if (u >= 0) unders.splice(u, 1); rec.n = Math.max(0, rec.n - 1); };
  function thaw(g) {
    const f = g._frozen;
    if (!f) return;
    g._frozen = null;
    if (f.obs) f.obs.disconnect();
    drop(f.im, f.rec);
    f.hidden.forEach(([e, v, pe]) => { e.style.visibility = v; e.style.pointerEvents = pe; e.removeAttribute('data-hid'); });
    const i = frozen.indexOf(g); if (i >= 0) frozen.splice(i, 1);
    L.stats.kept = frozen.length;
  }
  function sweep() { frozen.slice().forEach((g) => { if (!g.isConnected) thaw(g); }); }
  /** A copy of the stage for a photo: the kept pictures cannot be read from inside a copy, so it gets the drawing back. */
  L.unkeep = (copy) => {
    copy.querySelectorAll('image[data-kept]').forEach((e) => e.remove());
    copy.querySelectorAll('[data-hid]').forEach((e) => { e.style.visibility = ''; e.removeAttribute('data-hid'); });
    return copy;
  };
  /* Put a finished picture in place, and a moment later stop drawing the still parts it shows. */
  function show(g, keep, rec, box, M, fresh, cut) {
    g._shooting = true;
    const done = () => { g._shooting = false; };
    const put = () => {
      try {
        if (!g.isConnected || g._frozen || g._changed || (rec.cv && rec.n)) return done();
        let im;
        if (rec.cv) {
          const host = document.getElementById('app'), now = K.stage.getScreenCTM();
          if (!host || !now) return done();
          if (!underBox) { underBox = document.createElement('div'); underBox.id = 'lookUnder'; }
          if (!underBox.isConnected) host.insertBefore(underBox, K.stage);
          im = rec.cv;
          const sw = box[2] * M.a, sh = box[3] * M.d;                        // where it sits on the stage
          im._box = [M.a * box[0] + M.e, M.d * box[1] + M.f, sw, sh, Math.max(1, sw * now.a), Math.max(1, sh * now.d)];
          im.style.width = im._box[4].toFixed(2) + 'px'; im.style.height = im._box[5].toFixed(2) + 'px';
          underBox.appendChild(im); unders.push(im); placeUnder(true);
        } else {
          im = document.createElementNS(K.NS, 'image');
          im.setAttribute('x', box[0]); im.setAttribute('y', box[1]); im.setAttribute('width', box[2]); im.setAttribute('height', box[3]);
          im.setAttribute('preserveAspectRatio', 'none'); im.setAttribute('pointer-events', 'none'); im.setAttribute('data-kept', '1');
          im.setAttribute('href', rec.url);
          im.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', rec.url);
          g.insertBefore(im, g.firstChild);                                   // under the drawing until it has had time to show
        }
        rec.n++;
        setTimeout(() => {
          done();
          if (!g.isConnected || g._frozen || g._changed || !im.isConnected) return drop(im, rec);
          // The still parts stop being drawn; the live parts (and the groups that hold them) stay.
          // They are hidden, not removed, and still take taps exactly where they are painted, so every
          // tap lands on the same thing as before (the picture itself takes none).
          markLive(g, keep);
          const live = new Set(g.querySelectorAll(LIVE)), path = new Set(), hidden = [];
          live.forEach((e) => { for (let n = e.parentNode; n && n !== g; n = n.parentNode) path.add(n); });
          (function walk(node) { for (const ch of node.children) { if (ch === im || live.has(ch)) continue; if (path.has(ch)) walk(ch); else { hidden.push([ch, ch.style.visibility, ch.style.pointerEvents]); ch.style.visibility = 'hidden'; ch.setAttribute('data-hid', '1'); if (!ch.style.pointerEvents && !ch.hasAttribute('pointer-events')) ch.style.pointerEvents = 'painted'; } } })(g);
          // if the place changes anything inside afterwards, the picture would be out of date: draw it live again
          // (a change to the group itself only moves it, which only a picture cut to the screen minds; and a change inside a live part is not in the picture)
          let obs = null;
          if (typeof MutationObserver !== 'undefined') {
            const inPic = (q) => { const t = q.target.nodeType === 1 ? q.target : q.target.parentNode; if (!t) return false; if (t === g) return q.type !== 'attributes' || (cut && q.attributeName === 'transform'); const l = t.closest(LIVE); return !(l && l !== g && g.contains(l)); };
            obs = new MutationObserver((recs) => { if (recs.some(inPic)) { g._changed = true; thaw(g); } });
            obs.observe(g, { subtree: true, childList: true, attributes: true, characterData: true });
          }
          g._frozen = { im, hidden, rec, keep, under: !!rec.cv, obs };
          frozen.push(g); L.stats.kept = frozen.length;
        }, fresh ? 160 : 90);
      } catch (e) { done(); }
    };
    if (rec.cv) return put();
    const probe = new Image();
    probe.onerror = done;
    probe.onload = put;
    probe.src = rec.url;
  }
  function shot(g, keep, under, peek) {
    try {
      sweep();
      if (!g.isConnected || g._frozen || g._shooting || g._changed) return;
      const st = K.stage, sm = st.getScreenCTM(), gm = g.getScreenCTM();
      if (!sm || !gm || !sm.a || !sm.d) return;
      const inv = sm.inverse(), M = inv.multiply(gm), det = M.a * M.d - M.b * M.c;   // the group's own space -> stage units
      if (Math.abs(det) < 1e-6) return;
      const at = (m, x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
      const grown = Math.sqrt(Math.abs(det)), straight = Math.abs(M.b) < 1e-4 && Math.abs(M.c) < 1e-4;
      // the picture is painted in the group's own units, so it stays right however the group moves or bobs afterwards
      const bb = g.getBBox();
      let lx = bb.x - 4, ly = bb.y - 4, lw = bb.width + 8, lh = bb.height + 8, cut = false;
      if (lw * lh * Math.abs(det) > 1.6e6) {
        cut = true;
        // a backdrop reaches far past the screen: only what can be seen now, and always the whole 1200 x 800 play area
        // (a phone's sliding view can reach a little past the sides of the play area, so there is room to spare there)
        if (!straight) return;
        const r = st.getBoundingClientRect(), a = at(inv, r.left, r.top), b = at(inv, r.right, r.bottom);
        const side = b[0] - a[0] < 1190 ? 60 : 6, Mi = M.inverse();
        const p = at(Mi, Math.min(0, a[0]) - side, Math.min(0, a[1]) - 6), q = at(Mi, Math.max(1200, b[0]) + side, Math.max(800, b[1]) + 6);
        const x0 = Math.max(lx, Math.min(p[0], q[0])), y0 = Math.max(ly, Math.min(p[1], q[1])), x1 = Math.min(lx + lw, Math.max(p[0], q[0])), y1 = Math.min(ly + lh, Math.max(p[1], q[1]));
        lx = Math.round(x0); ly = Math.round(y0); lw = Math.round(x1 - x0); lh = Math.round(y1 - y0);
      }
      if (!(lw * grown > 20 && lh * grown > 20)) return;
      if (under && !(straight && M.a > 0 && M.d > 0)) under = false;
      // (sizes go in steps, so things that are alike but a little bigger or smaller can share one picture)
      const step = Math.pow(1.3, Math.ceil(Math.log(grown) / Math.log(1.3) - 1e-6));
      const k = Math.min(Math.max(0.5, Math.min(Math.abs(sm.a) * (window.devicePixelRatio || 1), 2.6)) * step, Math.sqrt(5.5e6 / (lw * lh)));
      const W = Math.max(2, Math.round(lw * k)), H = Math.max(2, Math.round(lh * k)), box = [lx, ly, lw, lh];
      const key = [g._sig || (g._sig = hash(g.innerHTML)), under ? 'u' : 'i', lx.toFixed(1), ly.toFixed(1), lw.toFixed(1), lh.toFixed(1), W, H].join();
      const hit = shelf.get(key);
      if (hit && (hit.url || !hit.n)) { shelf.delete(key); shelf.set(key, hit); show(g, keep, hit, box, M, false, cut); return 'shown'; }
      const line = making.get(key);
      if (line) { line.push((rec) => { if (rec.url) show(g, keep, rec, box, M, true, cut); }); return 'shown'; }
      if (peek) return;

      // a copy of the still parts, with the paints they use
      const svg = document.createElementNS(K.NS, 'svg');
      svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `${lx} ${ly} ${lw} ${lh}`); svg.setAttribute('preserveAspectRatio', 'none');
      const body = document.createElementNS(K.NS, 'g');
      markLive(g, keep);
      for (const c of g.children) body.appendChild(c.cloneNode(true));
      body.querySelectorAll(LIVE + ',image[data-kept]').forEach((e) => e.remove());
      if (body.querySelectorAll('path,circle,ellipse,rect,polygon').length < 6) return;   // not worth a picture
      const dfs = document.createElementNS(K.NS, 'defs'), ids = new Set();
      const grab = (node) => {
        const re = /url\(["']?#([^)"']+)["']?\)/g, src = node.outerHTML;
        let m;
        while ((m = re.exec(src))) { if (ids.has(m[1])) continue; ids.add(m[1]); const e = document.getElementById(m[1]); if (e) { dfs.appendChild(e.cloneNode(true)); grab(e); } }
      };
      grab(body);
      svg.appendChild(dfs); svg.appendChild(body);
      const xml = new XMLSerializer().serializeToString(svg);

      g._shooting = true;
      making.set(key, []);
      const done = (rec) => { g._shooting = false; const line = making.get(key) || []; making.delete(key); if (rec) line.forEach((fn) => fn(rec)); };
      const img = new Image();
      img.onerror = done;
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = W; c.height = H;
          const cx = c.getContext('2d');
          cx.drawImage(img, 0, 0, W, H);
          // make sure it really painted (a browser that cannot do this leaves the canvas empty)
          let ok = 0;
          for (const [fx, fy] of [[0.5, 0.5], [0.12, 0.12], [0.88, 0.12], [0.12, 0.88], [0.88, 0.88], [0.5, 0.25], [0.5, 0.75], [0.3, 0.5], [0.7, 0.5], [0.3, 0.3], [0.7, 0.7]]) if (cx.getImageData(Math.floor(fx * (W - 1)), Math.floor(fy * (H - 1)), 1, 1).data[3] > 8) ok++;
          if (ok < 3) { c.width = c.height = 0; return done(); }
          if (under) {                                                        // the page shows this drawing surface itself
            const rec = { cv: c, n: 0 };
            shelve(key, rec); done(rec);
            return show(g, keep, rec, box, M, true, cut);
          }
          c.toBlob((blob) => {
            c.width = c.height = 0;                                           // hand the drawing memory back straight away
            if (!blob) return done();
            const rec = { url: URL.createObjectURL(blob), n: 0 };
            shelve(key, rec);
            done(rec);
            if (g.isConnected && !g._frozen && !g._changed) show(g, keep, rec, box, M, true, cut);
          }, 'image/png');
        } catch (e) { done(); /* this browser cannot keep a picture of it: the drawing stays as it is */ }
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    } catch (e) { g._shooting = false; }
  }
  /** Keep this group of still scenery as a picture. A picture made on an earlier visit goes in at once; a new one
      is painted a little after the place has been drawn.
      under: it is the very bottom of the place (nothing is drawn beneath it), so the page can show it under the drawing. */
  const queue = [];
  L.freeze = (g, keep, under) => {
    if (!g || typeof Image === 'undefined' || typeof requestAnimationFrame !== 'function' || g.querySelectorAll('path,circle,ellipse,rect,polygon').length < 6) return g;
    if (!queue.length) requestAnimationFrame(() => { for (const [q, kp, un] of queue.splice(0)) if (shot(q, kp, un, true) !== 'shown') setTimeout(() => shot(q, kp, un), 450); });
    g._sig = hash(g.innerHTML) + L.level();                                   // what it is made of, as first drawn: the name its picture is kept under
    queue.push([g, keep, under]);
    return g;
  };
  // a turned or resized screen shows a different part of the place: draw live at once, and paint the pictures again after
  let turnT = 0, again = [];
  addEventListener('resize', () => {
    frozen.slice().forEach((g) => { again.push([g, g._frozen.keep, g._frozen.under]); thaw(g); });
    clearTimeout(turnT);
    turnT = setTimeout(() => { const list = again; again = []; list.forEach(([g, keep, under]) => { if (g.isConnected) shot(g, keep, under); }); }, 700);
  });

  /* ---------- the speed watch ----------
     Times the frames while a place is open. A slow spell is under 25 pictures a second, or well under what this
     device has shown it can do in a lighter place (a phone saving its battery never does more than 30, so 30 is
     not slow there). A few slow spells in a row take the look down one step, for good on this device. The lighter
     look shows at once in the place that is open, and is used for everything drawn from then on. */
  function relook() {
    const n = L.level(), sc = K.layers && K.layers.scene;
    if (!sc || n > 1) return;
    const memo = new Map(), crowd = new Map(), lim = small(), st = K.stage;
    const up = (e) => { if (!e || e === st || e.nodeType !== 1) return 1; let v = memo.get(e); if (v === undefined) { v = grow(e) * up(e.parentNode); memo.set(e, v); } return v; };
    for (const e of sc.querySelectorAll(TRIM)) {
      if (e.closest('[data-hid]')) continue;                                   // already kept as a picture: not drawn
      const id = e.getAttribute('fill').slice(5, -1), kind = id.slice(1, -6), hex = '#' + id.slice(-6);
      if (kind === 'gl') { e.setAttribute('fill', 'none'); continue; }
      if (kind === 'sh') { e.setAttribute('fill', hex); continue; }
      if (n === 0) { e.setAttribute('fill', kind === 'ir' ? hex : flatOf(id.slice(-6))); continue; }
      if (kind === 'ir') continue;
      let bb;
      try { bb = e.getBBox(); } catch (err) { continue; }
      const area = bb.width * bb.height * grow(e) * up(e.parentNode);
      if (area < lim || area > BIG) e.setAttribute('fill', flatOf(id.slice(-6)));
      else { const l = crowd.get(id); if (l) l.push(e); else crowd.set(id, [e]); }
    }
    for (const [id, els] of crowd) if (els.length >= CROWD) els.forEach((e) => e.setAttribute('fill', flatOf(id.slice(-6))));
  }
  let gaps = [], sum = 0, prev = 0, slow = 0, quiet = 0, seen = '', best = 0;
  function watch(now) {
    requestAnimationFrame(watch);
    placeUnder();
    if (document.hidden || K.busy || K.curName !== seen) { if (K.curName !== seen) { seen = K.curName; slow = 0; sweep(); } quiet = now + 3000; gaps = []; sum = 0; prev = 0; return; }
    if (now < quiet) { prev = now; return; }
    if (prev) { const d = now - prev; gaps.push(d); sum += d; }
    prev = now;
    if (sum < 3000) return;
    gaps.sort((p, q) => p - q);
    const fps = 1000 / gaps[gaps.length >> 1];
    gaps = []; sum = 0;
    L.stats.fps = Math.round(fps);
    if (seen) L.stats.by[seen] = L.stats.fps;
    if (fps > best) best = fps;
    const lag = fps < 25 ? 3 : best >= 50 && fps < 42 ? 2 : 0;
    if (!lag || L.level() === 0 || !seen || seen === 'start') { slow = 0; return; }
    slow += lag;
    if (slow < 6) return;
    slow = 0;
    dev.look = L.level() - 1; keep(); L.apply();
    try { relook(); } catch (e) { /* the lighter look then starts with the next place */ }
  }
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(watch);
})();
