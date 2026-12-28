import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Star Cartographer of Seven Spires",
    es: "Cartógrafo estelar de Siete Agujas",
    de: "Sternenkartograf von Siebenspitz",
    fr: "Cartographe stellaire de Sept-Flèches",
    zh: "七尖塔的星图绘师",
    jp: "七つの尖塔の星図師",
  },
  flavor: {
    en: "Only six shadows cross the plaza. He leaves a blank for the missing sun.",
    es: "Solo seis sombras cruzan la plaza. Deja un espacio para el sol perdido.",
    de: "Nur sechs Schatten wandern über den Platz. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Six ombres seulement traversent la place. Il laisse un blanc pour le soleil disparu.",
    zh: "广场上只掠过六道影子。他为失踪的太阳留了一块空白。",
    jp: "広場を横切る影は六つしかない。消えた太陽のために余白を残す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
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
  abilityFamilies: ["generate-resource", "modify-force"],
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
