/* Saved progress in localStorage, with safety copies so progress can be brought back */
(function () {
  const KEY = 'sparkle-kingdom-save-v1', KEEP = 'sparkle-kingdom-keep-v1', MAX_KEPT = 5;
  const D = K.data;
  const DEF = () => ({
    v: 1,
    cur: 0,
    names: D.NAMES.slice(),
    looks: D.PRINCESSES.map((p) => Object.assign({}, p)),
    unicorn: {
      name: 'Sparkle', mane: 0, acc: [true, false, false, false, false], hearts: 0,
      needs: { food: 3, mud: [0, 1, 2], messy: true, play: 2 }, doneAt: 0,
    },
    garden: { word: 0, plots: [], flowers: 0 },
    treats: [],
    room: {
      wall: 0, floor: 0,
      items: [
        { t: 'bed', x: 300, y: 560 }, { t: 'rug', x: 640, y: 640 }, { t: 'lamp', x: 1010, y: 560 },
      ],
    },
    tea: { guests: [], cups: [], plates: [] },
    stars: 0,
    settings: { voice: true, music: true, playMins: 20 },
  });
  const NESTED = ['unicorn', 'garden', 'room', 'tea', 'settings'];
  const rid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const copy = (o) => JSON.parse(JSON.stringify(o));
  const arr = (a) => (Array.isArray(a) ? a : []);

  /* what a save holds, in numbers a grown-up can read */
  const info = (d) => ({
    stars: +(d && d.stars) || 0, pets: arr(d && d.pets).length, owned: arr(d && d.owned).length,
    medals: +(d && d.mission && d.mission.medals) || 0, nights: +(d && d.sleep && d.sleep.total) || 0,
    mane: !!(d && d.sleep && d.sleep.starlight),
  });
  const worth = (d) => { const i = info(d); return i.stars + 10 * i.pets + 5 * i.owned + 5 * i.medals + 3 * i.nights + (+(d && d.unicorn && d.unicorn.hearts) || 0); };

  /* ---------- safety copies: one per play day, and one whenever Start over is used ---------- */
  const readKept = () => { try { return arr(JSON.parse(localStorage.getItem(KEEP))).filter((x) => x && x.d && typeof x.d === 'object'); } catch (e) { return []; } };
  function keep(why, data) {
    if (!data || worth(data) <= 0) return;
    const d = copy(data);
    delete d.craft;                       // the drawing is big; copies stay small so they never crowd out the photo album
    const a = readKept();
    a.push({ at: Date.now(), why, w: worth(d), d });
    // over the limit: let go of the emptiest older copy, never the newest and never a fuller one
    while (a.length > MAX_KEPT) { let j = 0; for (let i = 1; i < a.length - 1; i++) if (a[i].w < a[j].w) j = i; a.splice(j, 1); }
    for (;;) { try { localStorage.setItem(KEEP, JSON.stringify(a)); return; } catch (e) { if (a.length <= 1) return; a.shift(); } }
  }

  /* ---------- joining two games: the fuller one is kept whole, the other adds its stars, pets and unlocked things ---------- */
  const WHOLE = ['names', 'looks', 'unicorn', 'room', 'tea', 'settings', 'kpos', 'got', 'pets', 'owned', 'sleep', 'mission'];
  function join(x, y) {
    const [a, b] = worth(x) >= worth(y) ? [x, y] : [y, x];
    const o = copy(a), e = copy(b);
    for (const k in e) if (o[k] === undefined || o[k] === null) o[k] = e[k];
    // places and school progress (not who the princesses are or how their rooms look): take whichever game did more there
    for (const k in e) {
      const p = o[k], q = e[k];
      if (!WHOLE.includes(k) && p && q && typeof p === 'object' && typeof q === 'object' && JSON.stringify(q).length > JSON.stringify(p).length) o[k] = q;
    }
    // the same game seen twice (an older copy of itself, or one already added) must not count its stars twice
    const same = a.sid === b.sid || arr(a.got).includes(b.sid) || arr(b.got).includes(a.sid);
    const add = (p, q) => (same ? Math.max(+p || 0, +q || 0) : (+p || 0) + (+q || 0));
    o.stars = add(a.stars, e.stars);
    const ids = new Set(arr(a.pets).map((p) => p && p.id));
    o.pets = copy(arr(a.pets)).concat(arr(e.pets).filter((p) => p && p.id && !ids.has(p.id)));
    o.owned = [...new Set(arr(a.owned).concat(arr(e.owned)))];
    ['petFood', 'petToys'].forEach((k) => { if (typeof e[k] === 'number') o[k] = Math.max(typeof a[k] === 'number' ? a[k] : e[k], e[k]); });
    if (a.sleep || e.sleep) {
      o.sleep = Object.assign({}, e.sleep, a.sleep);
      o.sleep.total = Math.max(+(a.sleep && a.sleep.total) || 0, +(e.sleep && e.sleep.total) || 0);
      o.sleep.starlight = !!((a.sleep && a.sleep.starlight) || (e.sleep && e.sleep.starlight));
    }
    if (a.mission && e.mission) o.mission.medals = add(a.mission.medals, e.mission.medals);
    o.namedOnce = !!(a.namedOnce || e.namedOnce);
    o.sid = a.sid || b.sid || rid();
    o.got = [...new Set(arr(a.got).concat(arr(b.got), [a.sid, b.sid]))].filter((s) => s && s !== o.sid);
    return o;
  }
  /* a pasted save is someone's typing as far as the game knows: keep only plain data, and no page code in its words */
  function tidy(v, depth = 0) {
    if (depth > 12) return null;
    if (typeof v === 'string') return v.replace(/[<>"]/g, '').slice(0, 200000);
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    if (typeof v === 'boolean' || v === null) return v;
    if (Array.isArray(v)) return v.slice(0, 20000).map((x) => tidy(x, depth + 1));
    if (typeof v === 'object') {
      const o = {};
      Object.keys(v).forEach((k) => { if (!/^(__proto__|constructor|prototype)$/.test(k)) o[k.replace(/[<>"]/g, '')] = tidy(v[k], depth + 1); });
      return o;
    }
    return null;
  }
  const b64 = { to: (s) => btoa(unescape(encodeURIComponent(s))), from: (s) => decodeURIComponent(escape(atob(s))) };

  K.save = {
    data: null,
    load() {
      let s = null;
      try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
      const d = DEF();
      if (s && typeof s === 'object') {
        // every game gets its own id once, saved straight away, so a copy of it is always recognised as the same game
        if (!s.sid) { s.sid = rid(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* storage blocked */ } }
        for (const k in s) {
          if (NESTED.includes(k) && s[k] && typeof s[k] === 'object') d[k] = Object.assign(d[k], s[k]);
          else d[k] = s[k];
        }
        // keep saved princesses, and add any new princesses (e.g. Bella) that came with an update
        const def = DEF();
        if (!Array.isArray(d.looks)) d.looks = def.looks;
        if (!Array.isArray(d.names)) d.names = def.names;
        while (d.looks.length < def.looks.length) d.looks.push(def.looks[d.looks.length]);
        while (d.names.length < def.names.length) d.names.push(def.names[d.names.length]);
        if (typeof d.stars !== 'number' || !isFinite(d.stars)) d.stars = 0;
        // first time she plays each day: tuck away a copy of the game as it was
        try {
          const last = readKept().pop(), day = (t) => new Date(t).toDateString();
          if (!last || day(last.at) !== day(Date.now())) keep('day', s);
        } catch (e) { /* storage blocked */ }
      }
      // one-time update: Bella has blonde hair
      if (!d.fixBellaHair && d.looks[6]) { d.looks[6].hair = 0; d.fixBellaHair = true; }
      if (!d.sid) d.sid = rid();
      this.data = d;
      return d;
    },
    write() {
      clearTimeout(this._t);
      this._t = setTimeout(() => this.flush(), 200);
    },
    flush() {
      clearTimeout(this._t);
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); return true; } catch (e) { return false; /* storage blocked */ }
    },
    /** Start over keeps a copy first, so a grown-up can bring the old game back. */
    reset() {
      try { keep('reset', this.data); } catch (e) { /* ignore */ }
      try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      this.data = DEF();
      this.data.sid = rid();
    },
    info,
    /** safety copies, newest first */
    kept() { return readKept().map((k, i) => ({ i, at: k.at, why: k.why, info: info(k.d) })).reverse(); },
    /** join safety copy i into the game being played; the page should reload afterwards */
    bringBack(i) {
      const k = readKept()[i];
      if (!k) return false;
      this.data = join(k.d, this.data);
      return this.flush();
    },
    /** the whole game as text, to carry it to another browser or device */
    code() {
      let d = copy(this.data);
      if (JSON.stringify(d).length > 60000) delete d.craft;
      return 'SK1.' + b64.to(JSON.stringify(d));
    },
    /** join a pasted save code into the game being played; returns what the pasted game held, or null if it is not a code */
    useCode(text) {
      let d = null;
      try { d = tidy(JSON.parse(b64.from(String(text).replace(/\s+/g, '').replace(/^SK1\./, '')))); } catch (e) { d = null; }
      if (!d || typeof d !== 'object' || Array.isArray(d) || !Array.isArray(d.looks) || !Array.isArray(d.names)) return null;
      if (typeof d.stars !== 'number') d.stars = 0;
      const was = info(d);
      this.data = join(d, this.data);
      return this.flush() ? was : null;
    },
  };
  K.save.load();
  // the same game open in two tabs: the tab that is not being played picks up the other one's progress
  // instead of saving its old copy over it later
  addEventListener('storage', (e) => { if (e.key === KEY && e.storageArea === localStorage) location.reload(); });
  // family setup link (#family=Name1,Name2): names the first and last princess on this device,
  // makes them both blonde, then removes the names from the address bar. Names never live in the code.
  try {
    const m = location.hash.match(/^#family=([^&]+)/);
    if (m) {
      const d = K.save.data, [a, b] = decodeURIComponent(m[1]).split(',').map((s) => s.trim().slice(0, 14));
      const last = d.looks.length - 1;
      if (a) { d.names[0] = a; d.looks[0].hair = 0; }
      if (b && last > 0) { d.names[last] = b; d.looks[last].hair = 0; }
      d.namedOnce = true;
      localStorage.setItem(KEY, JSON.stringify(d));
      history.replaceState(null, '', location.pathname + location.search);
    }
  } catch (e) { /* ignore */ }
  K.me = () => K.save.data.looks[K.save.data.cur];
  K.myName = () => K.save.data.names[K.save.data.cur];
})();
