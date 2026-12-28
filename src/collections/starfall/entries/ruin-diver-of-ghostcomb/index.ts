import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "136",
  name: {
    en: "Ruin Diver of Ghostcomb",
    es: "Buceadora de ruinas de Cresta Fantasma",
    de: "Ruinentaucherin von Geisterkamm",
    fr: "Plongeuse des ruines de Crête Fantôme",
    zh: "幽灵岭的遗迹潜探者",
    jp: "幻の尾根の遺跡潜り",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. Her lamp burns even in the drowned archive.",
    es: "El viento silba entre torres vacías. Su lámpara arde incluso en el archivo sumergido.",
    de: "Der Wind pfeift durch leere Türme. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Le vent siffle entre les tours désertes. Sa lampe brûle même dans les archives englouties.",
    zh: "风穿过一排空塔，发出长啸。她的灯在水下档案馆里依旧燃烧。",
    jp: "無人の塔の間で風がうなる。水没した書庫でも彼女の灯は消えない。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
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
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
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
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
