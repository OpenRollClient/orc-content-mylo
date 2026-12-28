import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Lens Grinder of Vesper Quay",
    es: "Pulidora de lentes de Muelle Vespertino",
    de: "Linsenschleiferin von Abendkai",
    fr: "Polisseuse de lentilles de Quai du Soir",
    zh: "暮光码头的磨镜师",
    jp: "夕暮れの埠頭のレンズ磨き職人",
  },
  flavor: {
    en: "The last ships dock above the clouds. She polishes glass with powdered stardust.",
    es: "Las últimas naves atracan sobre las nubes. Pule el vidrio con polvo de estrellas.",
    de: "Die letzten Schiffe legen über den Wolken an. Sie poliert Glas mit Sternenstaub.",
    fr: "Les derniers navires accostent au-dessus des nuages. Elle polit le verre à la poussière d’étoiles.",
    zh: "末班船停靠在云层之上。她用星尘打磨玻璃。",
    jp: "最終便は雲の上に着く。星屑の粉で硝子を磨く。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
