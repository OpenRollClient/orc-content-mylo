import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Falling Fire of Vesper Quay",
    es: "Fuego descendente de Muelle Vespertino",
    de: "Fallendes Feuer von Abendkai",
    fr: "Pluie de feu de Quai du Soir",
    zh: "暮光码头的坠火",
    jp: "夕暮れの埠頭の降り注ぐ火",
  },
  flavor: {
    en: "The last ships dock above the clouds. The snow hisses under a copper sky.",
    es: "Las últimas naves atracan sobre las nubes. La nieve sisea bajo un cielo cobrizo.",
    de: "Die letzten Schiffe legen über den Wolken an. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Les derniers navires accostent au-dessus des nuages. La neige grésille sous un ciel cuivré.",
    zh: "末班船停靠在云层之上。铜色的天空下，积雪嘶嘶作响。",
    jp: "最終便は雲の上に着く。銅色の空の下で雪が音を立てて溶ける。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
