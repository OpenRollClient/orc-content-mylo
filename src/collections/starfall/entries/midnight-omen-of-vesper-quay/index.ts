import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Midnight Omen of Vesper Quay",
    es: "Presagio de medianoche de Muelle Vespertino",
    de: "Mitternachtsomen von Abendkai",
    fr: "Présage de minuit de Quai du Soir",
    zh: "暮光码头的午夜预兆",
    jp: "夕暮れの埠頭の真夜中の予兆",
  },
  flavor: {
    en: "The last ships dock above the clouds. Three bells ring beneath the earth.",
    es: "Las últimas naves atracan sobre las nubes. Tres campanas suenan bajo tierra.",
    de: "Die letzten Schiffe legen über den Wolken an. Drei Glocken läuten unter der Erde.",
    fr: "Les derniers navires accostent au-dessus des nuages. Trois cloches sonnent sous terre.",
    zh: "末班船停靠在云层之上。地下响起三口钟的鸣声。",
    jp: "最終便は雲の上に着く。地の底で三つの鐘が鳴る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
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
          amount: 4,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
