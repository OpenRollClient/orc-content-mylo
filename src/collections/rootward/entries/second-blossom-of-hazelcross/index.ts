import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Second Blossom of Hazelcross",
    es: "Segunda floración de Cruceavellano",
    de: "Zweite Blüte von Haselkreuz",
    fr: "Seconde floraison de Croix-Noisette",
    zh: "榛木关的二度花开",
    jp: "榛の辻の二度咲き",
  },
  flavor: {
    en: "Two roads cross on a living branch. White buds open on a charred stump.",
    es: "Dos caminos se cruzan en una rama viva. Brotan capullos blancos del tocón quemado.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Am verkohlten Stumpf öffnen sich weiße Knospen.",
    fr: "Deux chemins se croisent sur une branche vivante. Des boutons blancs éclosent sur une souche calcinée.",
    zh: "两条路在活树枝上交会。焦黑的树桩上绽开了白色花苞。",
    jp: "生きた枝の上で二つの道が交わる。焼けた切り株で白いつぼみが開く。",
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
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
