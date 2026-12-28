import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Second Blossom of Rosethorn",
    es: "Segunda floración de Rosalzarza",
    de: "Zweite Blüte von Rosendorn",
    fr: "Seconde floraison de Roncefleur",
    zh: "蔷棘堡的二度花开",
    jp: "茨の砦の二度咲き",
  },
  flavor: {
    en: "The watchtower blooms in winter. White buds open on a charred stump.",
    es: "La atalaya florece en invierno. Brotan capullos blancos del tocón quemado.",
    de: "Der Wachturm blüht im Winter. Am verkohlten Stumpf öffnen sich weiße Knospen.",
    fr: "La tour de guet fleurit en hiver. Des boutons blancs éclosent sur une souche calcinée.",
    zh: "望楼在严冬开花。焦黑的树桩上绽开了白色花苞。",
    jp: "冬になると物見塔に花が咲く。焼けた切り株で白いつぼみが開く。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
