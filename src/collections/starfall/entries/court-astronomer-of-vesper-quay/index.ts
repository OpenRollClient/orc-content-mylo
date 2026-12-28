import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Court Astronomer of Vesper Quay",
    es: "Astrónoma de la corte de Muelle Vespertino",
    de: "Hofastronomin von Abendkai",
    fr: "Astronome de cour de Quai du Soir",
    zh: "暮光码头的宫廷天文学家",
    jp: "夕暮れの埠頭の宮廷天文官",
  },
  flavor: {
    en: "The last ships dock above the clouds. She dates each chart a year ahead.",
    es: "Las últimas naves atracan sobre las nubes. Fecha cada mapa con un año de adelanto.",
    de: "Die letzten Schiffe legen über den Wolken an. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Les derniers navires accostent au-dessus des nuages. Elle date chaque carte un an à l’avance.",
    zh: "末班船停靠在云层之上。她在每张星图上都写下明年的日期。",
    jp: "最終便は雲の上に着く。どの星図にも一年先の日付を記す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
