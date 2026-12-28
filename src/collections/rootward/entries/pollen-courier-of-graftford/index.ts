import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Pollen Courier of Graftford",
    es: "Correo del polen de Vadoinjerto",
    de: "Pollenbote von Pfropffurt",
    fr: "Messager du pollen de Guégreffe",
    zh: "接枝渡的花粉信使",
    jp: "接ぎ木の渡しの花粉の飛脚",
  },
  flavor: {
    en: "Old roots still remember the riverbed. Every letter smells of a different spring.",
    es: "Las raíces viejas aún recuerdan el cauce. Cada carta huele a una primavera distinta.",
    de: "Alte Wurzeln kennen noch das Flussbett. Jeder Brief duftet nach einem anderen Frühling.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Chaque lettre embaume un printemps différent.",
    zh: "老根还记得河床的模样。每封信都藏着不同的春天气息。",
    jp: "古い根は今も川床を覚えている。手紙ごとに違う春の香りがする。",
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
  cost: 4,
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
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
