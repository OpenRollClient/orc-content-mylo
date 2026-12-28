import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "133",
  name: {
    en: "Comet Hound of Ghostcomb",
    es: "Sabueso de cometas de Cresta Fantasma",
    de: "Kometenhund von Geisterkamm",
    fr: "Limier des comètes de Crête Fantôme",
    zh: "幽灵岭的追彗犬",
    jp: "幻の尾根の彗星猟犬",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. Its nose follows a trail of iron.",
    es: "El viento silba entre torres vacías. Su olfato sigue un rastro de hierro.",
    de: "Der Wind pfeift durch leere Türme. Seine Nase folgt einer Spur von Eisen.",
    fr: "Le vent siffle entre les tours désertes. Son flair le guide sur une piste de fer.",
    zh: "风穿过一排空塔，发出长啸。它循着铁腥味一路追踪。",
    jp: "無人の塔の間で風がうなる。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
