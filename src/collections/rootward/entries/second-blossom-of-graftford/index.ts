import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Second Blossom of Graftford",
    es: "Segunda floración de Vadoinjerto",
    de: "Zweite Blüte von Pfropffurt",
    fr: "Seconde floraison de Guégreffe",
    zh: "接枝渡的二度花开",
    jp: "接ぎ木の渡しの二度咲き",
  },
  flavor: {
    en: "Old roots still remember the riverbed. White buds open on a charred stump.",
    es: "Las raíces viejas aún recuerdan el cauce. Brotan capullos blancos del tocón quemado.",
    de: "Alte Wurzeln kennen noch das Flussbett. Am verkohlten Stumpf öffnen sich weiße Knospen.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Des boutons blancs éclosent sur une souche calcinée.",
    zh: "老根还记得河床的模样。焦黑的树桩上绽开了白色花苞。",
    jp: "古い根は今も川床を覚えている。焼けた切り株で白いつぼみが開く。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 4,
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
