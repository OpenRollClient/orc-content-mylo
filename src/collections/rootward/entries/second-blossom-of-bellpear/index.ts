import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Second Blossom of Bellpear",
    es: "Segunda floración de Peraclara",
    de: "Zweite Blüte von Glockenbirn",
    fr: "Seconde floraison de Bellepoire",
    zh: "铃梨镇的二度花开",
    jp: "鐘梨の里の二度咲き",
  },
  flavor: {
    en: "The pears chime at every step. White buds open on a charred stump.",
    es: "Las peras repican a cada paso. Brotan capullos blancos del tocón quemado.",
    de: "Bei jedem Schritt läuten die Birnen. Am verkohlten Stumpf öffnen sich weiße Knospen.",
    fr: "À chaque pas, les poires tintent. Des boutons blancs éclosent sur une souche calcinée.",
    zh: "城每走一步，梨子便叮当作响。焦黑的树桩上绽开了白色花苞。",
    jp: "都が歩くたびに梨が鳴る。焼けた切り株で白いつぼみが開く。",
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
          kind: "draw",
          amount: 2,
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
