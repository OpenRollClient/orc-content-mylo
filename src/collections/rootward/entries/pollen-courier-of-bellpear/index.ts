import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Pollen Courier of Bellpear",
    es: "Correo del polen de Peraclara",
    de: "Pollenbote von Glockenbirn",
    fr: "Messager du pollen de Bellepoire",
    zh: "铃梨镇的花粉信使",
    jp: "鐘梨の里の花粉の飛脚",
  },
  flavor: {
    en: "The pears chime at every step. Every letter smells of a different spring.",
    es: "Las peras repican a cada paso. Cada carta huele a una primavera distinta.",
    de: "Bei jedem Schritt läuten die Birnen. Jeder Brief duftet nach einem anderen Frühling.",
    fr: "À chaque pas, les poires tintent. Chaque lettre embaume un printemps différent.",
    zh: "城每走一步，梨子便叮当作响。每封信都藏着不同的春天气息。",
    jp: "都が歩くたびに梨が鳴る。手紙ごとに違う春の香りがする。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
