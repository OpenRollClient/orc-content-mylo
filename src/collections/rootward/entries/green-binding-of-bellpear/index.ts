import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Green Binding of Bellpear",
    es: "Lazo verde de Peraclara",
    de: "Grüner Bund von Glockenbirn",
    fr: "Lien vert de Bellepoire",
    zh: "铃梨镇的青藤之契",
    jp: "鐘梨の里の緑の契り",
  },
  flavor: {
    en: "The pears chime at every step. Two trunks share a single vein.",
    es: "Las peras repican a cada paso. Dos troncos comparten una sola vena.",
    de: "Bei jedem Schritt läuten die Birnen. Zwei Stämme teilen sich eine Ader.",
    fr: "À chaque pas, les poires tintent. Deux troncs partagent une seule veine.",
    zh: "城每走一步，梨子便叮当作响。两棵树共用一条脉络。",
    jp: "都が歩くたびに梨が鳴る。二本の幹に一本の脈が通う。",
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
  cost: 1,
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
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
