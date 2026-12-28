import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Star Cartographer of Blue Meridian",
    es: "Cartógrafo estelar de Meridiano Azul",
    de: "Sternenkartograf von Blaumeridian",
    fr: "Cartographe stellaire de Méridien Bleu",
    zh: "蓝子午线的星图绘师",
    jp: "青の子午線の星図師",
  },
  flavor: {
    en: "A cobalt line divides the ruins. He leaves a blank for the missing sun.",
    es: "Una línea de cobalto divide las ruinas. Deja un espacio para el sol perdido.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Un trait bleu cobalt divise les ruines. Il laisse un blanc pour le soleil disparu.",
    zh: "一道钴蓝色的线横贯废墟。他为失踪的太阳留了一块空白。",
    jp: "瑠璃色の線が廃墟を二分する。消えた太陽のために余白を残す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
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
        condition: "other-own-lineage",
        lineage: "eternal",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
