import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Second Blossom of Waxbridge",
    es: "Segunda floración de Puentecera",
    de: "Zweite Blüte von Wachsbrück",
    fr: "Seconde floraison de Pont-de-Cire",
    zh: "蜡桥的二度花开",
    jp: "蜜蝋橋の二度咲き",
  },
  flavor: {
    en: "The bees mend the bridge each night. White buds open on a charred stump.",
    es: "Las abejas reparan el puente cada noche. Brotan capullos blancos del tocón quemado.",
    de: "Nachts flicken die Bienen die Brücke. Am verkohlten Stumpf öffnen sich weiße Knospen.",
    fr: "Chaque nuit, les abeilles réparent le pont. Des boutons blancs éclosent sur une souche calcinée.",
    zh: "每晚，蜜蜂都会修补桥面。焦黑的树桩上绽开了白色花苞。",
    jp: "夜ごと蜜蜂が橋を繕う。焼けた切り株で白いつぼみが開く。",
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
  cost: 3,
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
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
