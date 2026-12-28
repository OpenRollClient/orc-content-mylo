import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Second Blossom of Thistlegate",
    es: "Segunda floración de Portacardos",
    de: "Zweite Blüte von Disteltor",
    fr: "Seconde floraison de Porte-Chardon",
    zh: "蓟门的二度花开",
    jp: "薊の門の二度咲き",
  },
  flavor: {
    en: "At dusk the gates fold like petals. White buds open on a charred stump.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Brotan capullos blancos del tocón quemado.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Am verkohlten Stumpf öffnen sich weiße Knospen.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Des boutons blancs éclosent sur une souche calcinée.",
    zh: "暮色中，城门像花瓣一样合拢。焦黑的树桩上绽开了白色花苞。",
    jp: "日暮れには門が花びらのように閉じる。焼けた切り株で白いつぼみが開く。",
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
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
