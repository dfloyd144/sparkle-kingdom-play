/* Outside: five look-and-find places built on T.seek (tiny in the grass, digging underground, frogs at night,
   the deep sea, flying in the clouds), plus fishing on the lake and picking flowers. */
(function () {
  const A = K.art, I = A.icons, T = K.town, sh = K.shade;
  const me = () => K.save.data.looks[K.save.data.cur] || K.save.data.looks[0];
  const bug = (t) => (A.bug ? A.bug(t) : '');

  /* ---------- tiny in the grass ---------- */
  const TINY = [
    { word: 'ladybug', art: bug('ladybug'), facts: ['A ladybug has six legs.', 'Ladybugs eat the tiny bugs that hurt plants.'] },
    { word: 'bee', art: bug('bee'), facts: ['A bee visits flowers to make honey.', 'Bees dance to tell their friends where the flowers are.'] },
    { word: 'butterfly', art: bug('butterfly'), facts: ['A butterfly tastes with its feet.', 'A butterfly was a caterpillar first.'] },
    { word: 'ant', art: bug('ant'), facts: ['An ant can carry things much heavier than itself.', 'Ants live together in a big family called a colony.'] },
    { word: 'caterpillar', art: bug('caterpillar'), facts: ['A caterpillar eats and eats, then makes a chrysalis.'] },
    { word: 'snail', art: bug('snail'), facts: ['A snail carries its home on its back.', 'A snail has thousands of tiny teeth.'] },
    { word: 'dragonfly', art: bug('dragonfly'), facts: ['A dragonfly can fly backwards.'] },
    { word: 'grasshopper', art: bug('grasshopper'), facts: ['A grasshopper has its ears on its tummy.', 'A grasshopper can jump twenty times its own length.'] },
    { word: 'giant spider', s: 1.7, art: A.zoo('spider', '#b48cf2'), facts: ['A spider has eight legs. Insects have six.', 'Spiders spin silk webs. Spider silk is stronger than steel.', 'This spider is a friendly giant. Most spiders are smaller than a coin.'] },
    { word: 'giant spider', s: 1.4, art: A.zoo('spider', '#ff9ec7'), facts: ['Spiders are not insects. They are arachnids.', 'A spider has eight eyes, but most cannot see very well.'] },
  ];
  const blade = (k) => { const c = ['#5fc27e', '#74d18a', '#4fb070'][k % 3], d = ['#4fb070', '#5fc27e', '#3f9a62'][k % 3]; return `<path d="M-52 60 Q-50 -30 -30 -74 Q-22 -20 -18 60Z" fill="${c}"/><path d="M-22 60 Q-10 -50 6 -86 Q14 -30 16 60Z" fill="${d}"/><path d="M12 60 Q24 -24 46 -66 Q50 -10 52 60Z" fill="${c}"/>`; };
  K.scenes.tiny = {
    enter(root) {
      const v = T.view();
      T.seek(root, v, {
        key: 'tiny', things: TINY, n: 8, cover: 'grass', coverArt: blade, fill: '#c9f0c2', sfx: 'swoosh', cs: 1,
        cursor: `<g transform="translate(0 40) scale(.3)">${A.princess(me())}</g>`,
        bg: (v2, Y0, Y1) => `${[160, 520, 880, 1080].map((x, k) => `<path d="M${x} ${Y1 + 200} Q${x + (k % 2 ? 40 : -40)} ${(Y0 + Y1) / 2} ${x + 10} ${Y0 - (v2.tall ? 60 : 10)}" stroke="#4fb070" stroke-width="${v2.tall ? 26 : 16}" fill="none"/><g transform="translate(${x + 10} ${Y0 - (v2.tall ? 60 : 10)}) scale(${v2.tall ? 3.4 : 2})">${A.flowerHead(T.COL[k * 2][1], 22)}</g>`).join('')}<rect x="-900" y="${Y1 + 30}" width="3000" height="2000" fill="#b08a5a"/>`,
        hint: 'Shrink! You are as tiny as an ant. Drag your finger to push the grass away, and find the bugs hiding there.',
        done: 'You found all the bugs, and the friendly giant spider!',
      });
    },
  };

  /* ---------- digging underground ---------- */
  const gem = `<path d="M-26 -34 H26 L40 -14 L0 30 L-40 -14Z" fill="#9fd2ff" stroke="#5a9ee0" stroke-width="4" stroke-linejoin="round"/><path d="M-40 -14 H40 M-26 -34 L-12 -14 L0 30 L12 -14 L26 -34 M0 -34 V-14" stroke="#5a9ee0" stroke-width="2.5" fill="none"/>`;
  const fossil = `<ellipse rx="52" ry="38" fill="#d9c9a8" stroke="#b09a72" stroke-width="4"/><path d="M-30 6 Q-6 -30 26 -8 M-22 8 l-4 14 M-10 0 l-2 16 M2 -4 l2 16 M14 -4 l6 14" stroke="#8a7450" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="30" cy="-8" r="8" fill="#8a7450"/>`;
  const seed = `<ellipse cy="6" rx="18" ry="24" fill="#b8855a" stroke="#8a5f3a" stroke-width="3"/><path d="M0 -16 Q-4 -40 12 -52" stroke="#6fd08a" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="18" cy="-54" rx="12" ry="7" fill="#6fd08a"/><path d="M0 28 q-6 16 4 30" stroke="#f4e2c8" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const carrot = `<path d="M-16 -26 Q0 -36 16 -26 Q10 30 0 52 Q-10 30 -16 -26Z" fill="#ff9a4a" stroke="#e07a1e" stroke-width="3"/><path d="M-8 -30 q-10 -22 -2 -30 M0 -32 v-30 M8 -30 q10 -22 2 -30" stroke="#6fd08a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const DIG = [
    { word: 'worm', art: `<g transform="translate(0 20)">${A.zoo('worm', '#ffb8c9')}</g>`, facts: ['Worms make the soil healthy for plants.', 'A worm has no eyes. It feels its way in the dark.'] },
    { word: 'beetle', art: `<g transform="translate(0 20)">${A.zoo('beetle', '#6cb6ff')}</g>`, facts: ['A beetle has hard wing covers, like a little shield.'] },
    { word: 'roly poly', art: `<g transform="translate(0 20)">${A.zoo('rolypoly', '#b9bcc9')}</g>`, facts: ['A roly poly rolls into a ball when it is shy.', 'A roly poly is not a bug. It is a cousin of crabs!'] },
    { word: 'mole', s: 1.3, art: `<g transform="translate(0 24)">${A.zoo('mole', '#8a7a8e')}</g>`, facts: ['A mole digs tunnels with its big front paws.', 'A mole can dig a tunnel as long as a school bus in one day.'] },
    { word: 'ant', art: bug('ant'), facts: ['Ants dig rooms under the ground: a nursery, a pantry and a bedroom.'] },
    { word: 'carrot', art: carrot, facts: ['A carrot is a root. It grows under the ground.'] },
    { word: 'gem', art: gem, facts: ['Gems are rocks that sparkle when they are cut and polished.'] },
    { word: 'fossil', art: fossil, facts: ['A fossil is a bone that turned to stone, long, long ago.'] },
    { word: 'seed', art: seed, facts: ['A seed sends a root down and a shoot up.'] },
    { word: 'bunny', s: 1.1, art: `<g transform="translate(0 30)">${A.pet('bunny', '#ffffff')}</g>`, facts: ['Rabbits live under the ground in a home called a burrow.'] },
  ];
  const clod = (k) => { const c = ['#a87e5a', '#9a7050', '#b58a64'][k % 3]; return `<path d="M-56 -30 Q-20 -62 30 -50 Q64 -30 56 20 Q30 58 -24 52 Q-66 30 -56 -30Z" fill="${c}"/><circle cx="${-20 + (k % 5) * 8}" cy="${-10 + (k % 3) * 10}" r="7" fill="${sh(c, -0.18)}"/><circle cx="18" cy="14" r="4.5" fill="${sh(c, 0.2)}"/>`; };
  K.scenes.dig = {
    enter(root) {
      const v = T.view();
      T.seek(root, v, {
        key: 'dig', things: DIG, n: 8, cover: 'dirt', coverArt: clod, fill: '#7a5a40', sfx: 'brush',
        cursor: `<g transform="rotate(20)"><rect x="-5" y="-80" width="10" height="70" rx="4" fill="#d9a86a" stroke="#b08040" stroke-width="3"/><path d="M-22 -14 H22 V10 Q0 44 -22 10Z" fill="#c9d6e8" stroke="#8a9ab8" stroke-width="4" stroke-linejoin="round"/></g>`,
        bg: (v2, Y0) => `<rect x="-900" y="-1500" width="3000" height="${Y0 + 1500 - (v2.tall ? 90 : 46)}" fill="#bfe6ff"/><rect x="-900" y="${Y0 - (v2.tall ? 100 : 52)}" width="3000" height="${v2.tall ? 44 : 24}" fill="#74d18a"/>${[200, 560, 900].map((x) => `<g transform="translate(${x} ${Y0 - (v2.tall ? 96 : 50)}) scale(${v2.tall ? 1.6 : 0.9})">${A.tulip('#ff7fb2')}</g>`).join('')}`,
        hint: 'Dig under the ground! Drag your finger to dig the dirt away. What is hiding down there?',
        done: 'You dug it all up! So many things live under the ground.',
      });
    },
  };

  /* ---------- frogs at night ---------- */
  const NITE = [
    { word: 'frog', art: A.zoo('frog', '#6fd08a'), facts: ['A frog starts its life as a tadpole.', 'A frog catches bugs with its sticky tongue.'] },
    { word: 'tree frog', s: 0.8, art: A.zoo('frog', '#b6e86a'), facts: ['A tree frog has sticky toes for climbing.'] },
    { word: 'bullfrog', s: 1.25, art: A.zoo('frog', '#4fa87a'), facts: ['A bullfrog has a very deep voice. It sounds like a cow!', 'A group of frogs is called an army.'] },
    { word: 'toad', art: A.zoo('frog', '#b8955a'), facts: ['A toad has dry, bumpy skin. A frog has wet, smooth skin.'] },
    { word: 'firefly', art: bug('firefly'), facts: ['A firefly makes its own light to talk to other fireflies.'] },
    { word: 'owl', art: A.pet('owl', '#b8855a'), facts: ['An owl flies without a sound.', 'Owls sleep in the day and wake up at night.'] },
    { word: 'turtle', art: A.pet('turtle', '#6fd08a'), facts: ['A turtle can pull its head inside its shell.'] },
    { word: 'duck', art: A.zoo('duck', '#ffffff'), facts: ['A duck can sleep with one eye open.'] },
    { word: 'fish', art: `<g transform="translate(0 -26)">${A.zoo('fish', '#ff9a4a')}</g>`, facts: ['Fish sleep with their eyes open. They have no eyelids.'] },
    { word: 'hedgehog', art: A.pet('hedgehog', '#b8855a'), facts: ['A hedgehog comes out at night to look for snacks.'] },
  ];
  const torch = `<g transform="rotate(-30)"><rect x="-10" y="6" width="20" height="50" rx="6" fill="#ff7fb2" stroke="#d05a90" stroke-width="3"/><path d="M-18 -12 H18 L10 8 H-10Z" fill="#ffd166" stroke="#e6a52e" stroke-width="3" stroke-linejoin="round"/></g>`;
  K.scenes.frogs = {
    enter(root) {
      const v = T.view();
      T.seek(root, v, {
        key: 'frogs', things: NITE, n: 8, cover: 'dark', dark: '#0b1438', fill: '#34447a', cursor: `<g transform="translate(60 80)">${torch}</g>`, cs: 1,
        bg: (v2, Y0, Y1) => `<ellipse cx="600" cy="${(Y0 + Y1) / 2}" rx="${v2.tall ? 520 : 560}" ry="${(Y1 - Y0) * 0.36}" fill="#4a68b0" stroke="#5a78c0" stroke-width="10"/>${[[330, 0.38], [760, 0.5], [520, 0.66], [880, 0.34]].map(([x, f]) => `<g transform="translate(${x} ${K.lerp(Y0, Y1, f)}) scale(${v2.tall ? 1.7 : 1})"><ellipse rx="46" ry="16" fill="#5fc27e"/><path d="M0 0 L46 -8 L44 8Z" fill="#4a68b0"/></g>`).join('')}${[90, 160, 1040, 1110].map((x, k) => `<path d="M${x} ${Y1} Q${x + 10} ${Y1 - 200} ${x + (k % 2 ? 30 : -30)} ${Y1 - (v2.tall ? 420 : 240)}" stroke="#3f9a62" stroke-width="${v2.tall ? 12 : 7}" fill="none" stroke-linecap="round"/>`).join('')}`,
        hint: 'It is dark at the pond. Drag your finger to shine the flashlight, and find the frogs and their friends.',
        done: 'You found everyone at the pond! Good night, frogs.',
      });
    },
  };

  /* ---------- the deep sea ---------- */
  const angler = `<path d="M30 -10 L58 -30 V14Z" fill="#5a78c0" stroke="#3f5a9e" stroke-width="3" stroke-linejoin="round"/><ellipse rx="42" ry="30" fill="#6c8ad8" stroke="#3f5a9e" stroke-width="3"/><path d="M-20 -26 Q-40 -66 -58 -44" stroke="#3f5a9e" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-60" cy="-42" r="16" fill="url(#gGlow)"/><circle cx="-60" cy="-42" r="7" fill="#fff6c8"/><circle cx="-18" cy="-8" r="8" fill="#fff"/><circle cx="-20" cy="-8" r="4" fill="#3a2a44"/><path d="M-36 10 Q-20 20 -4 10" stroke="#3a2a44" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-8" cy="6" rx="6" ry="4" fill="url(#gCheek)"/>`;
  K.scenes.deep = {
    enter(root) {
      const v = T.view();
      const things = (T.SEA || []).map((c) => ({ word: c.word, art: c.art, s: (c.s || 1) * 0.9, facts: c.facts })).concat([
        { word: 'anglerfish', art: angler, facts: ['An anglerfish carries its own little lantern in the dark.', 'The deep sea is always dark. Sunlight cannot reach that far down.'] },
        { word: 'sea star', art: `<path d="${A.star(40)}" fill="#ff9a4a" stroke="#e07a1e" stroke-width="4" stroke-linejoin="round"/><circle cx="-8" cy="-4" r="4" fill="#3a2a44"/><circle cx="8" cy="-4" r="4" fill="#3a2a44"/><path d="M-6 8 Q0 14 6 8" stroke="#3a2a44" stroke-width="3" fill="none" stroke-linecap="round"/>`, facts: ['A sea star has no brain and no blood.', 'If a sea star loses an arm, it grows a new one.'] },
      ]);
      T.seek(root, v, {
        key: 'deep', things, n: 8, cover: 'dark', dark: '#04102e', fill: '#123a78', r: 1.1,
        cursor: `<g transform="translate(0 36) scale(.3)">${A.princess(me())}</g><circle cy="-10" r="52" fill="#dff4ff" opacity=".25" stroke="#fff" stroke-width="4"/>`,
        bg: (v2, Y0, Y1) => `${[120, 420, 780, 1060].map((x, k) => `<path d="M${x} ${Y1 + 60} q${k % 2 ? 40 : -40} -120 0 -${v2.tall ? 300 : 170} q${k % 2 ? -30 : 30} -80 10 -${v2.tall ? 160 : 90}" stroke="${k % 2 ? '#3fae8a' : '#2f8f7a'}" stroke-width="${v2.tall ? 22 : 13}" fill="none" stroke-linecap="round"/>`).join('')}<rect x="-900" y="${Y1 + 40}" width="3000" height="2000" fill="#e8d6a8"/>${Array.from({ length: 12 }, (_, k) => `<circle cx="${(k * 211) % 1150 + 20}" cy="${K.lerp(Y0, Y1, ((k * 37) % 100) / 100)}" r="${5 + (k % 3) * 3}" fill="#fff" opacity=".3"/>`).join('')}`,
        hint: 'Dive down to the deepest part of the ocean. It is dark down here! Drag your finger to shine your light and find the sea animals.',
        done: 'You found the animals of the deep sea! You are a real ocean explorer.',
      });
    },
  };

  /* ---------- flying in the clouds ---------- */
  const balloon = `<path d="M-12 30 L-8 52 H8 L12 30" stroke="#b08040" stroke-width="3" fill="none"/><rect x="-10" y="50" width="20" height="16" rx="4" fill="#d9a86a" stroke="#b08040" stroke-width="3"/><path d="M0 -60 Q50 -56 44 -6 Q30 28 0 34 Q-30 28 -44 -6 Q-50 -56 0 -60Z" fill="#ff7fb2" stroke="#d05a90" stroke-width="4"/><path d="M0 -60 Q20 -10 0 34 M0 -60 Q-20 -10 0 34" stroke="#ffd166" stroke-width="8" fill="none"/>`;
  const kite = `<path d="M0 -50 L34 0 L0 50 L-34 0Z" fill="#6cb6ff" stroke="#3f86d0" stroke-width="4" stroke-linejoin="round"/><path d="M0 -50 V50 M-34 0 H34" stroke="#3f86d0" stroke-width="3"/><path d="M0 50 q14 20 0 40 q-14 20 0 40" stroke="#ff7fb2" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const wings = `${[-1, 1].map((d) => `<path d="M${d * 20} -150 Q${d * 150} -260 ${d * 170} -130 Q${d * 150} -80 ${d * 30} -110Z" fill="#fff" stroke="#ffc2e2" stroke-width="6" opacity=".95" stroke-linejoin="round"/>`).join('')}`;
  K.scenes.sky = {
    enter(root) {
      const v = T.view(), M = K.data.MANES, UF = ['Unicorns live in stories. People have told unicorn stories for thousands of years.', 'A cloud is made of tiny drops of water, too light to fall.', 'The higher you fly, the colder the air gets.', 'A baby unicorn is called a foal, just like a baby horse.', 'The sky looks blue because sunlight bounces around in the air.', 'Fluffy white clouds are called cumulus clouds.'];
      const things = UF.map((f, k) => ({ word: 'unicorn', s: 0.85, art: `<g transform="translate(${k % 2 ? 30 : -30} 60) scale(${k % 2 ? -0.34 : 0.34} .34)">${A.unicorn({ mane: (k * 2 + 1) % M.length, acc: [] })}</g>`, facts: [f] }))
        .concat([{ word: 'balloon', art: balloon, facts: ['Hot air goes up. That is how a hot air balloon flies.'] }, { word: 'kite', art: kite, facts: ['A kite needs wind to fly.'] }]);
      T.seek(root, v, {
        key: 'sky', things, n: 8, cover: 'cloud', coverArt: (k) => `<g transform="translate(${k % 2 ? -8 : 8} 26) scale(1.25)">${A.cloud(1)}</g>`, fill: '#9fd8ff', sfx: 'whoosh',
        cursor: `<g transform="translate(0 44) scale(.32)">${wings}${A.princess(me())}</g>`,
        bg: (v2, Y0) => `<g transform="translate(${v2.tall ? 980 : 1060} ${Y0 + (v2.tall ? 60 : 30)}) scale(${v2.tall ? 1.3 : 0.8})">${A.sun()}</g>`,
        hint: 'Fly up into the sky with the wings on your dress! Drag your finger to blow the clouds away, and find the unicorns.',
        done: 'You found all the unicorns in the sky!',
      });
    },
  };

  /* ---------- fishing on the lake ---------- */
  K.scenes.lake = {
    enter(root) {
      const v = T.view(), tall = v.tall, cs = tall ? 1.6 : 1;
      const WY = tall ? v.top + 760 : 350, BOT = tall ? v.bot - 200 : 780, TIP = { x: tall ? 520 : 470, y: WY - 190 * cs }, PX = tall ? 250 : 240;
      T.bg(root, `<g transform="translate(${tall ? 950 : 1040} ${v.top + (tall ? 420 : 110)}) scale(${tall ? 1.2 : 0.7})">${A.sun()}</g><rect x="-900" y="${WY}" width="3000" height="2800" fill="#6cb6ff"/><rect x="-900" y="${WY + (BOT - WY) * 0.5}" width="3000" height="2800" fill="#4f9ae8" opacity=".6"/>
        <rect x="-900" y="${WY - 6}" width="3000" height="${tall ? 16 : 10}" fill="#dff4ff" opacity=".8"/><g transform="translate(0 ${WY})"><rect x="-20" y="${-26 * cs}" width="${PX + 150 * cs}" height="${26 * cs}" rx="6" fill="#d9a86a" stroke="#b08040" stroke-width="4"/>${[60, PX + 100 * cs].map((x) => `<rect x="${x - 10 * cs}" y="${-26 * cs}" width="${20 * cs}" height="${120 * cs}" fill="#b08040"/>`).join('')}</g>
        <g transform="translate(${PX} ${WY - 26 * cs}) scale(${cs * 0.62})">${A.princess(me())}</g><path d="M${PX + 40 * cs} ${WY - 110 * cs} L${TIP.x} ${TIP.y}" stroke="#8a5f3a" stroke-width="${6 * cs}" stroke-linecap="round"/>`, 'url(#gSky)');
      const fishG = K.g('', root), line = K.el('path', { stroke: '#fff', 'stroke-width': 3 * cs, fill: 'none' }, root);
      const hook = K.g(`<path d="M0 -20 V8 A12 12 0 1 1 -12 8" stroke="#c9d6e8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cy="-22" r="5" fill="#ff7fb2"/>`, root, { 'pointer-events': 'none' });
      const hit = K.el('rect', { x: -900, y: WY - 400, width: 3000, height: 4000, fill: '#fff', opacity: 0 }, root);
      T.back(root, v);
      const set = T.banner(root, v, ''), cap = T.caption(root, v);
      const bucket = K.g(`<path d="M-34 -40 H34 L26 20 H-26Z" fill="#c9a6ff" stroke="#8a66d0" stroke-width="4" stroke-linejoin="round"/><path d="M-30 -40 Q0 -84 30 -40" stroke="#8a66d0" stroke-width="5" fill="none"/>`, root, { transform: `translate(${PX - 150 * cs > 60 ? PX - 150 * cs : 80} ${WY - 50 * cs}) scale(${cs})` });
      const bnum = K.g('', bucket, { transform: 'translate(0 -6)' });
      const REST = { x: TIP.x + 70 * cs, y: WY - 46 * cs }, H = { x: REST.x, y: REST.y }, COLS = ['#ff9a4a', '#ff7fb2', '#ffd23f', '#b48cf2', '#6fd08a', '#ff5a6e'];
      let q = null, reeling = false, caught = 0, misses = 0;
      const rows = COLS.length, fish = COLS.map((c, k) => {
        const el = K.g(`<g class="fl">${A.zoo('fish', c)}</g><g class="num" transform="translate(0 -44)"></g>`, fishG);
        return { el, c, k, x: K.rand(100, 1100), y: WY + 110 * cs + (k * (BOT - WY - 170 * cs)) / (rows - 1), dir: k % 2 ? 1 : -1, sp: K.rand(50, 110) * (tall ? 1.4 : 1), val: 0, on: false, cool: 0 };
      });
      const label = (f) => { f.el.querySelector('.num').innerHTML = A.label(String(f.val), 30); };
      const ask = () => {
        const kind = K.pick(['add', 'add', 'times', 'times', 'double', 'take']); let a, b, text, say, ans;
        if (kind === 'add') { a = K.irand(4, 9); b = K.irand(3, 9); ans = a + b; text = `${a} + ${b}`; say = `${a} plus ${b}`; }
        else if (kind === 'times') { a = K.pick([2, 3, 4, 5, 10]); b = K.irand(2, 6); ans = a * b; text = `${a} × ${b}`; say = `${a} times ${b}`; }
        else if (kind === 'double') { a = K.irand(6, 12); ans = a * 2; text = `double ${a}`; say = text; }
        else { a = K.irand(11, 20); b = K.irand(2, 9); ans = a - b; text = `${a} − ${b}`; say = `${a} take away ${b}`; }
        q = { text, say, ans }; misses = 0;
        const vals = [ans]; [1, -1, 2, -2, 10, -10, 3, 5].forEach((d) => { if (vals.length < fish.length && ans + d > 0 && !vals.includes(ans + d)) vals.push(ans + d); });
        K.shuffle(vals).forEach((val, k) => { fish[k].val = val; label(fish[k]); fish[k].el.querySelector('.fl').removeAttribute('filter'); });
        set(`Catch the fish:  ${text}`); K.voice.say(`Which fish is ${say}?`);
      };
      const drawHook = () => { K.place(hook, H.x, H.y, cs); line.setAttribute('d', `M${TIP.x} ${TIP.y} L${H.x} ${H.y - 22 * cs}`); };
      const move = (p) => { if (reeling) return; H.x = K.clamp(p.x, 70, 1130); H.y = K.clamp(p.y - (tall ? 110 : 60), WY + 50 * cs, BOT - 10); };
      K.drag(hit, { start: move, move });
      const land = async (f) => {
        reeling = true; f.on = true; K.audio.sfx('splash'); const y0 = H.y, x0 = H.x;
        await K.tween(700, (e) => { H.y = K.lerp(y0, WY - 60 * cs, e); H.x = K.lerp(x0, TIP.x + 60 * cs, e); }, 'out');
        if (f.val === q.ans) {
          caught++; K.audio.sfx('chime'); K.fx.sparkle(H.x, H.y, { n: 14, spread: 90 }); cap(`${q.say} is ${q.ans}. You caught it!`);
          const b = bucket.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)/);
          await K.tween(450, (e) => { f.x = K.lerp(H.x, +b[1], e); f.y = K.lerp(H.y, +b[2] - 40 * cs, e) - Math.sin(e * Math.PI) * 120 * cs; K.place(f.el, f.x, f.y, cs * (1 - e * 0.5)); });
          bnum.innerHTML = A.label(String(caught), 30); K.replay(bucket, 'pop', 400); K.audio.sfx('count', caught);
          f.on = false; f.x = f.dir > 0 ? -80 : 1280; f.y = WY + 110 * cs + (f.k * (BOT - WY - 170 * cs)) / (rows - 1);
          if (caught % 5 === 0) { await K.wait(900); K.fx.confetti(50, 600, v.top); K.audio.sfx('fanfare'); cap(`${caught} fish! Now we let them go. Swim home, little fish!`); T.daily('lake', 3, 600, v.M); K.audio.sfx('splash'); await K.wait(2200); }
          else await K.wait(1400);
          ask();
        } else {
          misses++; K.audio.sfx('boing'); cap(`That fish is ${f.val}. We need ${q.say}. Back you go, little fish!`);
          await K.wait(900); f.on = false; f.cool = 2.5; f.y = WY + 110 * cs + (f.k * (BOT - WY - 170 * cs)) / (rows - 1); K.audio.sfx('splash');
          if (misses >= 2) { const r = fish.find((g) => g.val === q.ans); if (r) K.replay(r.el, 'pop', 600), K.fx.sparkle(r.x, r.y, { n: 10, spread: 70 }); }
        }
        H.x = REST.x; H.y = REST.y; reeling = false;
      };
      K.every((dt) => {
        fish.forEach((f) => {
          if (f.on) { f.x = H.x; f.y = H.y + 26 * cs; }
          else { f.cool -= dt; f.x += f.dir * f.sp * dt; if (f.x > 1260) f.dir = -1; if (f.x < -60) f.dir = 1; if (!reeling && q && f.cool <= 0 && H.y > WY && K.dist(f.x, f.y, H.x, H.y + 8 * cs) < 50 * cs) land(f); }
          K.place(f.el, f.x, f.y, cs); f.el.querySelector('.fl').setAttribute('transform', `scale(${f.dir} 1)`);
        });
        drawHook();
      });
      ask();
      K.hintOnce('lake', 'Let us go fishing! Every fish has a number. Read the question at the top, then drag the hook to the fish with the answer.');
    },
  };

  /* ---------- picking flowers ---------- */
  const FC = [['red', '#ff5a6e'], ['yellow', '#ffd23f'], ['pink', '#ff9ec7'], ['blue', '#6cb6ff'], ['purple', '#b48cf2']];
  const bloom = (c) => `<path d="M0 0 Q-6 -40 0 -78" stroke="#4fb070" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="-16" cy="-28" rx="16" ry="8" fill="#6fd08a" transform="rotate(30 -16 -28)"/><g transform="translate(0 -84)">${A.flowerHead(c, 24)}</g>`;
  K.scenes.flowers = {
    enter(root) {
      const v = T.view(), tall = v.tall, cs = tall ? 1.6 : 1, HY = tall ? v.top + 430 : 300, S = K.save.data;
      T.bg(root, `<rect x="-900" y="${HY}" width="3000" height="2800" fill="#8fdc9a"/><rect x="-900" y="${HY}" width="3000" height="${tall ? 30 : 18}" fill="#a9e8b0"/>`, 'url(#gSky)');
      const cols = tall ? 4 : 8, rows = tall ? 4 : 2, Y0 = HY + 190 * cs, Y1 = tall ? v.bot - 760 : 560, few = [S.cur].concat(S.looks.map((_, i) => i).filter((i) => i !== S.cur)).slice(0, tall ? 4 : 7);
      const flG = K.g('', root);
      T.back(root, v);
      const set = T.banner(root, v, ''), cap = T.caption(root, v);
      const C = T.cast(root, v, { band: tall ? [v.bot - 450, v.bot - 400] : [690, 770], xs: tall ? [360, 1090] : [330, 1100], s: tall ? 0.85 : 0.5, girls: few, pets: !tall, maxPets: 2 });
      const BX = tall ? 160 : 150, BY = tall ? v.bot - 400 : 740;
      const basket = K.g(`<g transform="scale(${cs * 1.6})">${I.basket}</g>`, root, { transform: `translate(${BX} ${BY})` });
      const inB = K.g('', root, { 'pointer-events': 'none' });
      let need = {}, order = [], total = 0, want = 0, done = 0, who = 0, busy = false;
      const flowers = [];
      const grow = (f, pop) => { f.c = K.irand(0, FC.length - 1); f.gone = false; f.el.innerHTML = `<g class="in"><g class="sway" style="animation-delay:-${(f.k % 5) * 0.4}s">${bloom(FC[f.c][1])}</g></g><rect x="-34" y="-120" width="68" height="126" fill="#fff" opacity="0"/>`; if (pop) K.replay(f.el.firstChild, 'pop-in', 500); };
      for (let k = 0; k < cols * rows; k++) {
        const c = k % cols, r = Math.floor(k / cols), f = { k, x: 110 + ((c + 0.5) * 980) / cols + ((r % 2) ? 34 : -34), y: rows === 1 ? Y0 : K.lerp(Y0, Y1, r / (rows - 1)), el: K.g('', flG, { class: 'btn' }) };
        K.place(f.el, f.x, f.y, cs); grow(f); flowers.push(f); K.tap(f.el, () => pickF(f));
      }
      const txt = () => order.map(([c, n]) => `${n} ${FC[c][0]}`).join(' and ');
      const next = () => {
        const have = FC.map((_, c) => flowers.filter((f) => !f.gone && f.c === c).length), cs2 = K.shuffle(FC.map((_, c) => c).filter((c) => have[c] > 0));
        const two = done > 0 && cs2.length > 1; order = cs2.slice(0, two ? 2 : 1).map((c) => [c, K.irand(two ? 1 : 2, Math.min(have[c], two ? 4 : 5))]);
        need = {}; order.forEach(([c, n]) => { need[c] = n; }); want = order.reduce((s, o) => s + o[1], 0); total = 0; inB.innerHTML = '';
        const a = C.girls[who % C.girls.length]; set(`Pick ${txt()}`); K.voice.say(`${a.name} would like ${txt()} ${want === 1 ? 'flower' : 'flowers'}.`); a.play('a-wave', 800); busy = false;
      };
      const pickF = (f) => {
        if (f.gone || busy) return;
        if (!need[f.c]) { K.replay(f.el.firstChild, 'shake', 400); K.audio.sfx('boing'); T.word(v, FC[f.c][0], f.x, f.y - 130 * cs, { sayText: `This flower is ${FC[f.c][0]}. We need ${txt()}.` }); return; }
        need[f.c]--; total++; f.gone = true; f.el.innerHTML = ''; K.audio.sfx('pop');
        const n = total, art = `<g transform="rotate(${(n - (want + 1) / 2) * 16})">${bloom(FC[f.c][1])}</g>`;
        T.toss(art, f.x, f.y, BX, BY - 20 * cs, cs, 450).then(() => { K.g(art, inB, { transform: `translate(${BX} ${BY - 20 * cs}) scale(${cs})` }); K.audio.sfx('count', n); K.fx.number(n, BX, BY - 200 * cs, { say: true }); });
        K.wait(4500).then(() => grow(f, true));
        if (total < want) return;
        busy = true; const a = C.girls[who++ % C.girls.length];
        K.wait(1300).then(() => { cap(order.length > 1 ? `${order[0][1]} and ${order[1][1]} make ${want}. A bouquet of ${want} flowers!` : `A bouquet of ${want} ${FC[order[0][0]][0]} flowers!`); inB.innerHTML = ''; return T.toss(`<g>${order.map(([c], k) => `<g transform="rotate(${k * 24 - 12})">${bloom(FC[c][1])}</g>`).join('')}</g>`, BX, BY - 20 * cs, a.x, a.y - 120 * a.s, cs, 600); })
          .then(() => { a.happy(); a.play('a-twirl', 900); K.fx.hearts(a.x, a.y - 230 * a.s); C.say(a, 'Thank you!'); K.audio.sfx('sparkle'); K.emit('garden', { act: 'pick' }); if (++done === 3) T.daily('flowers', 3, 600, v.M); return K.wait(2400); }).then(next);
      };
      next();
      K.hintOnce('flowers', 'Let us pick flowers! Read the words at the top. Tap the flowers to pick the right colors for the bouquet.');
    },
  };

  const pic = (art, s = 0.6, y = 26) => `<g transform="translate(0 ${y}) scale(${s})">${art}</g>`;
  T.place('outside', 'tiny', 'tiny in the grass', 'Shrink down in the grass!', pic(bug('ladybug'), 0.75, 4));
  T.place('outside', 'dig', 'dig', 'Let us dig under the ground!', pic(A.zoo('mole', '#8a7a8e'), 1, 26));
  T.place('outside', 'frogs', 'frogs at night', 'Let us find frogs with a flashlight!', pic(A.zoo('frog', '#6fd08a'), 0.95, 26));
  T.place('outside', 'deep', 'deep sea', 'Dive to the deep sea!', pic(angler, 0.7, 4));
  T.place('outside', 'sky', 'fly in the sky', 'Fly up to the clouds!', `<g transform="translate(0 70) scale(.36)">${wings}</g><g transform="translate(0 22) scale(.5)">${A.cloud(1)}</g>`);
  T.place('outside', 'lake', 'fishing', 'Let us go fishing!', `<g transform="translate(0 6)">${A.zoo('fish', '#ff9a4a')}</g>`);
  T.place('outside', 'flowers', 'pick flowers', 'Let us pick flowers!', pic(bloom('#ff7fb2'), 0.7, 40));
})();
