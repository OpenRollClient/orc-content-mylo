import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "143",
  name: {
    en: "Boarding Pike of Ghostcomb",
    es: "Pica de abordaje de Cresta Fantasma",
    de: "Enterspieß von Geisterkamm",
    fr: "Pique d’abordage de Crête Fantôme",
    zh: "幽灵岭的登船长矛",
    jp: "幻の尾根の斬り込み槍",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. Star iron glints at the tip.",
    es: "El viento silba entre torres vacías. El hierro estelar reluce en la punta.",
    de: "Der Wind pfeift durch leere Türme. An der Spitze blitzt Sterneneisen.",
    fr: "Le vent siffle entre les tours désertes. Du fer stellaire brille à la pointe.",
    zh: "风穿过一排空塔，发出长啸。矛尖闪着星铁的寒光。",
    jp: "無人の塔の間で風がうなる。穂先で星の鉄がきらめく。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
