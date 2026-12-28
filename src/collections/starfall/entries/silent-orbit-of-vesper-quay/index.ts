import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "Silent Orbit of Vesper Quay",
    es: "Órbita silenciosa de Muelle Vespertino",
    de: "Stille Umlaufbahn von Abendkai",
    fr: "Orbite silencieuse de Quai du Soir",
    zh: "暮光码头的寂静星轨",
    jp: "夕暮れの埠頭の静寂の軌道",
  },
  flavor: {
    en: "The last ships dock above the clouds. A black moon crosses the clock face.",
    es: "Las últimas naves atracan sobre las nubes. Una luna negra cruza la esfera del reloj.",
    de: "Die letzten Schiffe legen über den Wolken an. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Les derniers navires accostent au-dessus des nuages. Une lune noire traverse le cadran.",
    zh: "末班船停靠在云层之上。一轮黑月掠过钟面。",
    jp: "最終便は雲の上に着く。黒い月が時計の文字盤を横切る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: [
    "mill",
    "draw",
    "damage-or-reflection",
    "generate-resource",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
