// The ledger itself: 52 differences across the four sets, six kinds in
// rotation — removed, recoloured, moved, resized, flipped, added — each
// with the found-log line the stall-keeper writes when you spot it.

export const DIFFERENCE_KINDS = ['removed', 'recoloured', 'moved', 'resized', 'flipped', 'added'];

// [object index, kind, found-log line]
const RAW = [
  [ // Set 1 — Lantern Row (10)
    [3, 'removed', 'a paper lantern went dark and vanished'],
    [7, 'recoloured', 'one lamp changed its festival colour'],
    [12, 'moved', 'a spice jar shuffled down the shelf'],
    [18, 'resized', 'a fruit basket swelled with mangoes'],
    [23, 'flipped', 'the tea cart turned to face the alley'],
    [27, 'added', 'an extra trinket appeared from nowhere'],
    [31, 'removed', 'a cake stand was carried away'],
    [37, 'recoloured', 'the ginger cat changed its collar'],
    [42, 'moved', 'a kettle crept closer to the stove'],
    [47, 'resized', 'a woven basket shrank in the wash'],
  ],
  [ // Set 2 — Spice & Silk (12)
    [1, 'recoloured', 'a chilli jar lost its red lid'],
    [6, 'removed', 'a bolt of silk slipped off the pile'],
    [11, 'flipped', 'a hand fan opened the other way'],
    [15, 'added', 'someone left a mystery bottle behind'],
    [19, 'moved', 'the mortar slid toward the turmeric'],
    [24, 'resized', 'an umbrella grew over the whole stall'],
    [28, 'recoloured', 'a sign board was repainted overnight'],
    [33, 'removed', 'a string of chillies was sold whole'],
    [38, 'flipped', 'a flower pot leaned the other way'],
    [41, 'added', 'a second oil lamp lit itself'],
    [45, 'moved', 'a basket of rambutan rolled left'],
    [49, 'resized', 'a tea pot puffed up with steam'],
  ],
  [ // Set 3 — Tea House Corner (14)
    [0, 'moved', 'the corner lantern drifted off its hook'],
    [4, 'resized', 'a cake stand grew a second tier'],
    [8, 'removed', 'the small cat slipped off the tea crate'],
    [13, 'recoloured', 'a kettle turned copper-bright'],
    [17, 'flipped', 'the JAMU sign now reads backwards'],
    [21, 'added', 'an uninvited flower pot joined the row'],
    [23, 'moved', 'the tea cart rolled a step toward you'],
    [26, 'removed', 'a bottle of syrup was pocketed'],
    [30, 'recoloured', 'a cloth bolt dyed itself indigo'],
    [35, 'resized', 'a spice jar doubled its chillies'],
    [37, 'flipped', 'the ginger cat turned its back on you'],
    [40, 'added', 'a spare fan appeared for the heat'],
    [44, 'moved', 'an oil lamp edged away from the curtain'],
    [48, 'removed', 'the last woven basket found a buyer'],
  ],
  [ // Set 4 — Midnight Closing (16)
    [2, 'flipped', 'a lantern swung to face the moon'],
    [5, 'added', 'a midnight bottle joined the shelf'],
    [9, 'removed', 'a fruit basket was packed for home'],
    [14, 'recoloured', 'a sign board glowed a new colour'],
    [16, 'moved', 'a mortar wandered to the next stall'],
    [20, 'resized', 'an umbrella shrank for the walk home'],
    [23, 'recoloured', 'the tea cart got a fresh coat of paint'],
    [25, 'flipped', 'a chilli string twisted the other way'],
    [29, 'added', 'one last cake stand stayed open late'],
    [32, 'removed', 'a flower pot was gifted to a regular'],
    [36, 'moved', 'a kettle hid behind the spice jars'],
    [37, 'resized', 'the ginger cat looks well fed tonight'],
    [39, 'recoloured', 'a cloth bolt faded to a new shade'],
    [43, 'flipped', 'a basket tipped its weave around'],
    [46, 'added', 'an extra lamp burned past closing'],
    [49, 'removed', 'the final tea pot was washed and gone'],
  ],
];

export const DIFFERENCES = RAW.map((setDiffs, setIdx) =>
  setDiffs.map(([obj, kind, log], i) => ({
    id: `${setIdx + 1}-${i + 1}`,
    set: setIdx,
    obj,
    kind,
    log,
    // How the altered panel changes this object.
    dx: kind === 'moved' ? 27 : 0,
    dy: kind === 'moved' ? -11 : 0,
    scaleMul: kind === 'resized' ? (i % 2 ? 0.6 : 1.5) : 1,
    colourShift: kind === 'recoloured' ? 3 : 0,
  })),
);

export const ALL_DIFFERENCES = DIFFERENCES.flat();
