import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Boarding Pike of Vesper Quay",
    es: "Pica de abordaje de Muelle Vespertino",
    de: "Enterspieß von Abendkai",
    fr: "Pique d’abordage de Quai du Soir",
    zh: "暮光码头的登船长矛",
    jp: "夕暮れの埠頭の斬り込み槍",
  },
  flavor: {
    en: "The last ships dock above the clouds. Star iron glints at the tip.",
    es: "Las últimas naves atracan sobre las nubes. El hierro estelar reluce en la punta.",
    de: "Die letzten Schiffe legen über den Wolken an. An der Spitze blitzt Sterneneisen.",
    fr: "Les derniers navires accostent au-dessus des nuages. Du fer stellaire brille à la pointe.",
    zh: "末班船停靠在云层之上。矛尖闪着星铁的寒光。",
    jp: "最終便は雲の上に着く。穂先で星の鉄がきらめく。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "draw",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
