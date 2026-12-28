import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Star Cartographer of Dawnscar",
    es: "Cartógrafo estelar de Cicatriz del Alba",
    de: "Sternenkartograf von Morgennarbe",
    fr: "Cartographe stellaire de Cicatrice du Jour",
    zh: "晓痕谷的星图绘师",
    jp: "暁の傷跡の星図師",
  },
  flavor: {
    en: "The crater still glows before sunrise. He leaves a blank for the missing sun.",
    es: "El cráter aún brilla antes del amanecer. Deja un espacio para el sol perdido.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Le cratère luit encore avant l’aube. Il laisse un blanc pour le soleil disparu.",
    zh: "日出前，陨坑仍泛着微光。他为失踪的太阳留了一块空白。",
    jp: "日の出前には今も隕石孔が光る。消えた太陽のために余白を残す。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw", "modify-force"],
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
