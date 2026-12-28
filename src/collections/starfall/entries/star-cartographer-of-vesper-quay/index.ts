import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Star Cartographer of Vesper Quay",
    es: "Cartógrafo estelar de Muelle Vespertino",
    de: "Sternenkartograf von Abendkai",
    fr: "Cartographe stellaire de Quai du Soir",
    zh: "暮光码头的星图绘师",
    jp: "夕暮れの埠頭の星図師",
  },
  flavor: {
    en: "The last ships dock above the clouds. He leaves a blank for the missing sun.",
    es: "Las últimas naves atracan sobre las nubes. Deja un espacio para el sol perdido.",
    de: "Die letzten Schiffe legen über den Wolken an. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Les derniers navires accostent au-dessus des nuages. Il laisse un blanc pour le soleil disparu.",
    zh: "末班船停靠在云层之上。他为失踪的太阳留了一块空白。",
    jp: "最終便は雲の上に着く。消えた太陽のために余白を残す。",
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
          amount: 2,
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
        lineage: "titan",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
