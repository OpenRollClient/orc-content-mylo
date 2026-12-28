import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Ruin Diver of Blue Meridian",
    es: "Buceadora de ruinas de Meridiano Azul",
    de: "Ruinentaucherin von Blaumeridian",
    fr: "Plongeuse des ruines de Méridien Bleu",
    zh: "蓝子午线的遗迹潜探者",
    jp: "青の子午線の遺跡潜り",
  },
  flavor: {
    en: "A cobalt line divides the ruins. Her lamp burns even in the drowned archive.",
    es: "Una línea de cobalto divide las ruinas. Su lámpara arde incluso en el archivo sumergido.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Un trait bleu cobalt divise les ruines. Sa lampe brûle même dans les archives englouties.",
    zh: "一道钴蓝色的线横贯废墟。她的灯在水下档案馆里依旧燃烧。",
    jp: "瑠璃色の線が廃墟を二分する。水没した書庫でも彼女の灯は消えない。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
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
          amount: 1,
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
