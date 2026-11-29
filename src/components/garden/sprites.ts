/**
 * Flower sprites as pixel bitmaps — one source of truth shared by the picker
 * icons (SVG) and the garden canvas (Pixi).
 *
 *   .  transparent      p  petal (player-chosen colour)
 *   C  bright centre    c  dark centre
 *   s  stem             L  leaf
 */
export type FlowerId =
  | "daisy"
  | "tulip"
  | "poppy"
  | "bell"
  | "sprout"
  | "sunflower"
  | "lavender"
  | "blossom";

export const STEM = "#7a9068";
export const LEAF = "#93aa79";
export const LEAF_LIGHT = "#b3c79c";
export const CENTRE_BRIGHT = "#ffd166";
export const CENTRE_DARK = "#2b1a0a";

export const FLOWERS: { id: FlowerId; name: string; rows: string[] }[] = [
  {
    id: "daisy",
    name: "Daisy",
    rows: [
      "..ppp..",
      ".phppp.",
      "ppCCCpp",
      "ppCCCpp",
      ".ppppp.",
      "..ppp..",
      "...s...",
      ".lLs...",
      "...sLl.",
      "...s...",
    ],
  },
  {
    id: "tulip",
    name: "Tulip",
    rows: [
      "..p.p..",
      ".ppppp.",
      ".phppp.",
      ".ppppp.",
      ".ppppp.",
      "..ppp..",
      "...s...",
      ".lLs...",
      "...sLl.",
      "...s...",
    ],
  },
  {
    id: "poppy",
    name: "Poppy",
    rows: [
      "..ppp..",
      ".phppp.",
      "ppppppp",
      "pppcppp",
      ".ppppp.",
      "..ppp..",
      "...s...",
      ".lLs...",
      "...sLl.",
      "...s...",
    ],
  },
  {
    id: "bell",
    name: "Bell",
    rows: [
      "...s...",
      "..ppp..",
      ".phppp.",
      ".ppppp.",
      ".ppppp.",
      "..ppp..",
      "...s...",
      ".lLs...",
      "...sLl.",
      "...s...",
    ],
  },
  {
    id: "sunflower",
    name: "Sunflower",
    rows: [
      "..p.p..",
      ".ppppp.",
      "ppcccpp",
      "ppcccpp",
      ".ppppp.",
      "..p.p..",
      "...s...",
      ".lLs...",
      "...sLl.",
      "...s...",
    ],
  },
  {
    id: "lavender",
    name: "Lavender",
    rows: [
      "...p...",
      "..php..",
      "...p...",
      "..ppp..",
      "...p...",
      "...s...",
      ".lLs...",
      "...sLl.",
      "...s...",
      "...s...",
    ],
  },
  {
    id: "blossom",
    name: "Blossom",
    rows: [
      "..p.p..",
      ".ppppp.",
      "..pCp..",
      ".ppppp.",
      "..p.p..",
      "...s...",
      ".lLs...",
      "...sLl.",
      "...s...",
      "...s...",
    ],
  },
  {
    id: "sprout",
    name: "Sprout",
    rows: [
      ".......",
      "..ppp..",
      ".phppp.",
      "..ppp..",
      "..LsL..",
      ".LLsLL.",
      "...s...",
      ".lLs...",
      "...sLl.",
      "...s...",
    ],
  },
];

export const SPRITE_W = 7;
export const SPRITE_H = 10;

/** Resolve a bitmap char to a colour, or null for transparent. */
/** Mix a colour toward white — used for the highlight pixel on each bloom. */
export function lighten(hex: string, amount = 0.42): string {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  const r = mix((n >> 16) & 255);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

export function charColour(ch: string, petal: string): string | null {
  switch (ch) {
    case "p":
      return petal;
    case "h":
      return lighten(petal);
    case "C":
      return CENTRE_BRIGHT;
    case "c":
      return CENTRE_DARK;
    case "s":
      return STEM;
    case "L":
      return LEAF;
    case "l":
      return LEAF_LIGHT;
    default:
      return null;
  }
}

/**
 * Nine petal colours chosen against the sage turf rather than against white.
 *
 * The old set came from the logo's bloom — electric pink, indigo, cyan — which
 * are far more saturated than the ground they sit on and read as stickers on
 * the grass. These are muted and warm-leaning, so they separate from the green
 * without shouting over it: reds and corals sit opposite sage on the wheel,
 * cream and butter pick up its warmth, and the cooler violets stay dusty.
 */
export const COLOURS = [
  "#e78fa6", // blush
  "#b85688", // mulberry
  "#8d6cb3", // lilac
  "#5e8ec2", // dusty blue
  "#d05a4c", // brick
  "#e8954f", // apricot
  "#f2c75c", // butter
  "#f5ecd9", // cream
  "#fdfbf3", // white
];

/** A chunky 9x9 disc, so swatches read as pixel art rather than CSS circles. */
export const DISC_9 = [
  "..xxxxx..",
  ".xxxxxxx.",
  "xxxxxxxxx",
  "xxxxxxxxx",
  "xxxxxxxxx",
  "xxxxxxxxx",
  "xxxxxxxxx",
  ".xxxxxxx.",
  "..xxxxx..",
];

/**
 * Scenery bitmaps — pots and bushes. Unlike flowers, which take the visitor's
 * chosen colour, each of these carries its own palette, so a variant is a
 * bitmap plus a colour map and nothing else.
 */
export type Bitmap = {
  name: string;
  w: number;
  h: number;
  rows: string[];
  palette: Record<string, string>;
};

/** Every pot is the same terracotta; they differ by silhouette alone. */
const TERRACOTTA = {
  r: "#9a5233", // rim and outline
  b: "#b96a44", // body
  g: "#d18a63", // highlight
  k: "#7f4227", // shadowed base
};
const LEAVES = { d: "#6b8f5a", m: "#86a86b", l: "#a3c285" };

export const POTS: Bitmap[] = [
  {
    name: "Classic",
    w: 7,
    h: 5,
    rows: ["rrrrrrr", ".bgbbb.", ".bbbbb.", "..bbb..", "..kkk.."],
    palette: TERRACOTTA,
  },
  {
    name: "Tall",
    w: 5,
    h: 7,
    rows: ["rrrrr", "bgbbb", "bbbbb", "bbbbb", ".bbb.", ".bbb.", ".kkk."],
    palette: TERRACOTTA,
  },
  {
    name: "Bowl",
    w: 9,
    h: 4,
    rows: ["rrrrrrrrr", ".bgbbbbb.", "..bbbbb..", "...kkk..."],
    palette: TERRACOTTA,
  },
  {
    name: "Square",
    w: 7,
    h: 5,
    rows: ["rrrrrrr", "bbbgbbb", "bbbbbbb", "bbbbbbb", ".kkkkk."],
    palette: TERRACOTTA,
  },
];

export const BUSHES: Bitmap[] = [
  {
    name: "Shrub",
    w: 9,
    h: 7,
    rows: [
      "..d.d.d..",
      ".dmdmdmd.",
      "dmmmmmmmd",
      "dmmlmmmmd",
      ".dmmmmmd.",
      "..dmmmd..",
      "...ddd...",
    ],
    palette: LEAVES,
  },
  {
    name: "Sprig",
    w: 7,
    h: 6,
    rows: ["..d.d..", ".dmdmd.", "dmmmmmd", "dmmlmmd", ".dmmmd.", "..ddd.."],
    palette: LEAVES,
  },
  {
    name: "Berry",
    w: 7,
    h: 7,
    rows: [
      "..d.d..",
      ".dmdmd.",
      "dmBmmmd",
      "dmmmBmd",
      "dmBmmmd",
      ".dmmmd.",
      "..ddd..",
    ],
    palette: { ...LEAVES, B: "#c94f6d" },
  },
  {
    name: "Spire",
    w: 5,
    h: 8,
    rows: ["..d..", ".dmd.", "dmmmd", "dmlmd", "dmmmd", ".dmd.", "..d..", "..d.."],
    palette: LEAVES,
  },
];

/** Resolve a scenery char against that item's own palette. */
export function bitmapColour(item: Bitmap, ch: string): string | null {
  return item.palette[ch] ?? null;
}

/**
 * The gardener, who wanders in now and then to water a clump.
 *
 * Drawn on an 11x16 grid rather than the plants' 7x10: a person needs room
 * for a face, shoulders, arms and two legs before the eye reads them as
 * human, and at 7 wide there is no room for any of it.
 *
 *   h straw hat   n hair   s skin   e eye
 *   c shirt       d denim  b boots  w watering can
 */
const GARDENER_PALETTE = {
  h: "#d9a441",
  n: "#3b2a1d",
  s: "#e8b58c",
  e: "#2b2b2b",
  c: "#e6ddc9",
  d: "#4a6fa5",
  b: "#5a3f28",
  w: "#9aa7b5",
};

/** Two walk frames, alternated, plus a pose holding the can out to water. */
export const GARDENER_WALK: Bitmap[] = [
  {
    name: "Walk 1",
    w: 11,
    h: 16,
    rows: [
      "...hhhhh...",
      "..hhhhhhh..",
      ".hhhhhhhhh.",
      "...nnnnn...",
      "...sssss...",
      "...seses...",
      "...sssss...",
      "..ccccccc..",
      ".ccdddddcc.",
      ".scdddddcs.",
      "..cdddddc..",
      "...ddddd...",
      "...dd.dd...",
      "...dd.dd...",
      "...bb.bb...",
      "..bbb.bbb..",
    ],
    palette: GARDENER_PALETTE,
  },
  {
    name: "Walk 2",
    w: 11,
    h: 16,
    rows: [
      "...hhhhh...",
      "..hhhhhhh..",
      ".hhhhhhhhh.",
      "...nnnnn...",
      "...sssss...",
      "...seses...",
      "...sssss...",
      "..ccccccc..",
      ".ccdddddcc.",
      ".scdddddcs.",
      "..cdddddc..",
      "...ddddd...",
      "...dd.dd...",
      "..dd...dd..",
      "..bb...bb..",
      ".bbb...bbb.",
    ],
    palette: GARDENER_PALETTE,
  },
];

export const GARDENER_WATER: Bitmap = {
  name: "Watering",
  w: 13,
  h: 16,
  rows: [
    "...hhhhh.....",
    "..hhhhhhh....",
    ".hhhhhhhhh...",
    "...nnnnn.....",
    "...sssss.....",
    "...seses.....",
    "...sssss.....",
    "..ccccccc....",
    ".ccdddddcc...",
    ".scdddddcsww.",
    "..cdddddc.www",
    "...ddddd..ww.",
    "...dd.dd.....",
    "...dd.dd.....",
    "...bb.bb.....",
    "..bbb.bbb....",
  ],
  palette: GARDENER_PALETTE,
};

/** Falling water, drawn as loose pixels under the can's spout. */
export const WATER_DROP = "#8ec5e6";
