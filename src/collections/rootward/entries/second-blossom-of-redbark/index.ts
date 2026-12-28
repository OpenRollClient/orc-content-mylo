import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Second Blossom of Redbark",
    es: "Segunda floración de Cortezaroja",
    de: "Zweite Blüte von Rotrinde",
    fr: "Seconde floraison de Rouge-Écorce",
    zh: "赤皮村的二度花开",
    jp: "赤樹の村の二度咲き",
  },
  flavor: {
    en: "The infirmary smells of hot resin. White buds open on a charred stump.",
    es: "La enfermería huele a resina caliente. Brotan capullos blancos del tocón quemado.",
    de: "Die Krankenstube duftet nach warmem Harz. Am verkohlten Stumpf öffnen sich weiße Knospen.",
    fr: "L’infirmerie sent la résine chaude. Des boutons blancs éclosent sur une souche calcinée.",
    zh: "医舍里弥漫着热树脂的清香。焦黑的树桩上绽开了白色花苞。",
    jp: "療養所には温めた樹脂の香りが漂う。焼けた切り株で白いつぼみが開く。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
