import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Star Cartographer of Nightwell",
    es: "Cartógrafo estelar de Pozonoche",
    de: "Sternenkartograf von Nachtbrunn",
    fr: "Cartographe stellaire de Puits-de-Nuit",
    zh: "夜井的星图绘师",
    jp: "夜の井戸の星図師",
  },
  flavor: {
    en: "Stars shine in the well at noon. He leaves a blank for the missing sun.",
    es: "Las estrellas brillan en el pozo a mediodía. Deja un espacio para el sol perdido.",
    de: "Mittags leuchten Sterne im Brunnen. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "À midi, des étoiles brillent dans le puits. Il laisse un blanc pour le soleil disparu.",
    zh: "正午，井中仍有星光。他为失踪的太阳留了一块空白。",
    jp: "真昼でも井戸の中に星が光る。消えた太陽のために余白を残す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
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
        condition: "other-own-lineage",
        lineage: "titan",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
