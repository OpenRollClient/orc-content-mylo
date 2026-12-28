import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Green Binding of Redbark",
    es: "Lazo verde de Cortezaroja",
    de: "Grüner Bund von Rotrinde",
    fr: "Lien vert de Rouge-Écorce",
    zh: "赤皮村的青藤之契",
    jp: "赤樹の村の緑の契り",
  },
  flavor: {
    en: "The infirmary smells of hot resin. Two trunks share a single vein.",
    es: "La enfermería huele a resina caliente. Dos troncos comparten una sola vena.",
    de: "Die Krankenstube duftet nach warmem Harz. Zwei Stämme teilen sich eine Ader.",
    fr: "L’infirmerie sent la résine chaude. Deux troncs partagent une seule veine.",
    zh: "医舍里弥漫着热树脂的清香。两棵树共用一条脉络。",
    jp: "療養所には温めた樹脂の香りが漂う。二本の幹に一本の脈が通う。",
  },
  source: {
    collection: "rootward",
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
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
