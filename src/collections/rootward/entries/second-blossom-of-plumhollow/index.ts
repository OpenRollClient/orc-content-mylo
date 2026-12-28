import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Second Blossom of Plumhollow",
    es: "Segunda floración de Ciruelabaja",
    de: "Zweite Blüte von Pflaumengrund",
    fr: "Seconde floraison de Valprune",
    zh: "梅谷的二度花开",
    jp: "梅の谷の二度咲き",
  },
  flavor: {
    en: "A single plum tree shades the market. White buds open on a charred stump.",
    es: "Un solo ciruelo da sombra al mercado. Brotan capullos blancos del tocón quemado.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Am verkohlten Stumpf öffnen sich weiße Knospen.",
    fr: "Un seul prunier ombrage le marché. Des boutons blancs éclosent sur une souche calcinée.",
    zh: "一株梅树为整座集市遮阴。焦黑的树桩上绽开了白色花苞。",
    jp: "一本の梅の木が市場をすっぽり覆う。焼けた切り株で白いつぼみが開く。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
