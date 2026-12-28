import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Star Cartographer of Ghostcomb",
    es: "Cartógrafo estelar de Cresta Fantasma",
    de: "Sternenkartograf von Geisterkamm",
    fr: "Cartographe stellaire de Crête Fantôme",
    zh: "幽灵岭的星图绘师",
    jp: "幻の尾根の星図師",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. He leaves a blank for the missing sun.",
    es: "El viento silba entre torres vacías. Deja un espacio para el sol perdido.",
    de: "Der Wind pfeift durch leere Türme. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Le vent siffle entre les tours désertes. Il laisse un blanc pour le soleil disparu.",
    zh: "风穿过一排空塔，发出长啸。他为失踪的太阳留了一块空白。",
    jp: "無人の塔の間で風がうなる。消えた太陽のために余白を残す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "hero",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
