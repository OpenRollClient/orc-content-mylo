import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Comet Hound of Vesper Quay",
    es: "Sabueso de cometas de Muelle Vespertino",
    de: "Kometenhund von Abendkai",
    fr: "Limier des comètes de Quai du Soir",
    zh: "暮光码头的追彗犬",
    jp: "夕暮れの埠頭の彗星猟犬",
  },
  flavor: {
    en: "The last ships dock above the clouds. Its nose follows a trail of iron.",
    es: "Las últimas naves atracan sobre las nubes. Su olfato sigue un rastro de hierro.",
    de: "Die letzten Schiffe legen über den Wolken an. Seine Nase folgt einer Spur von Eisen.",
    fr: "Les derniers navires accostent au-dessus des nuages. Son flair le guide sur une piste de fer.",
    zh: "末班船停靠在云层之上。它循着铁腥味一路追踪。",
    jp: "最終便は雲の上に着く。鉄の匂いを追って走る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
