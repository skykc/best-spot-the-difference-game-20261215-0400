// Pasar Malam Ledger — the four named night-market sets and every stall
// object that stands in them. Objects are placed on crowded shelf rows so
// no panel ever shows empty sky or empty ground: awnings, hanging lamps,
// spice jars, fruit, cloth, tea things, signs and one resident cat.

export const PANEL_W = 596;
export const PANEL_H = 452;

export const OBJECT_KINDS = [
  'lantern', 'spiceJar', 'fruitBasket', 'clothBolt', 'teaPot', 'signBoard',
  'umbrella', 'wovenBasket', 'cakeStand', 'bottle', 'flowerPot', 'oilLamp',
  'chilliString', 'mortar', 'fan', 'kettle',
];

export const SIGN_WORDS = ['TEH', 'KOPI', 'SATE', 'BATIK', 'REMPAH', 'BUAH', 'KUE', 'JAMU', 'MIE', 'ES'];

// A tiny deterministic generator: the same market every visit, so a
// difference is always exactly where the ledger says it is.
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const SET_DEFS = [
  {
    id: 1, name: 'Lantern Row', tagline: 'Paper lamps over the first stalls',
    diffCount: 10, hints: 3, timeBonus: 0,
    sky: '#1d2440', wall: '#3a2b4f', awningA: '#c8433c', awningB: '#f2d492',
    shelf: '#6e4525', rug: '#7a2e3a', glow: '#ffd98a',
    palette: ['#e4572e', '#f2a541', '#d1495b', '#30638e', '#7fb069', '#f2d492', '#9b5de5', '#00b4a2'],
  },
  {
    id: 2, name: 'Spice & Silk', tagline: 'Chilli red against batik indigo',
    diffCount: 12, hints: 3, timeBonus: 0,
    sky: '#14213d', wall: '#274156', awningA: '#1d7874', awningB: '#f4e1c1',
    shelf: '#5d3a1a', rug: '#274156', glow: '#ffe3a3',
    palette: ['#d1495b', '#eda83a', '#1d7874', '#f4e1c1', '#7c4dff', '#e4572e', '#2a9d8f', '#e9c46a'],
  },
  {
    id: 3, name: 'Tea House Corner', tagline: 'Steam, kettles and the ginger cat',
    diffCount: 14, hints: 4, timeBonus: 0,
    sky: '#201a33', wall: '#43304e', awningA: '#8e4585', awningB: '#f7d6c4',
    shelf: '#74401f', rug: '#5b2a4a', glow: '#ffd6a5',
    palette: ['#f28482', '#f6bd60', '#84a59d', '#f7ede2', '#8e4585', '#e4572e', '#457b9d', '#e9c46a'],
  },
  {
    id: 4, name: 'Midnight Closing', tagline: 'Last lamps, last bargains, deepest shelves',
    diffCount: 16, hints: 4, timeBonus: 0,
    sky: '#0d1326', wall: '#232946', awningA: '#b23a48', awningB: '#e8c872',
    shelf: '#59331b', rug: '#3d2c54', glow: '#ffe9b0',
    palette: ['#e4572e', '#e8c872', '#b23a48', '#3a86ff', '#06d6a0', '#ffbe0b', '#8338ec', '#fb5607'],
  },
];

// Lay one set out: five shelf rows of ten objects, jittered by seed, with
// the tea cart and the cat claiming two shelf slots in every set.
function buildObjects(def) {
  const rand = seeded(1000 + def.id * 777);
  const objects = [];
  const rows = [92, 164, 236, 308, 380];
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < 10; c++) {
      const i = r * 10 + c;
      const kind = OBJECT_KINDS[(i * 5 + def.id * 3 + r) % OBJECT_KINDS.length];
      objects.push({
        id: i,
        kind,
        x: 38 + c * 58 + Math.round((rand() - 0.5) * 10),
        y: rows[r] + Math.round((rand() - 0.5) * 8),
        s: 0.85 + rand() * 0.35,
        c: Math.floor(rand() * def.palette.length),
        flip: rand() < 0.3,
        word: SIGN_WORDS[(i + def.id) % SIGN_WORDS.length],
        seed: Math.floor(rand() * 10000),
      });
    }
  }
  // Signs and the tea cart always face the street — their lettering must
  // read correctly unless a flipped difference turns one around.
  for (const o of objects) if (o.kind === 'signBoard') o.flip = false;
  // The two residents every regular knows by sight.
  objects[23] = { ...objects[23], kind: 'teaCart', s: 1.15, flip: false };
  objects[37] = { ...objects[37], kind: 'cat', s: 1.1 };
  objects[8] = { ...objects[8], kind: 'cat', s: 0.95 };
  return objects;
}

export const SETS = SET_DEFS.map((def) => ({ ...def, objects: buildObjects(def) }));

export const TOTAL_DIFFERENCES = SETS.reduce((n, s) => n + s.diffCount, 0);
export const TOTAL_OBJECTS = SETS.reduce((n, s) => n + s.objects.length, 0);
