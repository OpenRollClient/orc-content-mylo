import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Pollen Courier of Plumhollow",
    es: "Correo del polen de Ciruelabaja",
    de: "Pollenbote von Pflaumengrund",
    fr: "Messager du pollen de Valprune",
    zh: "梅谷的花粉信使",
    jp: "梅の谷の花粉の飛脚",
  },
  flavor: {
    en: "A single plum tree shades the market. Every letter smells of a different spring.",
    es: "Un solo ciruelo da sombra al mercado. Cada carta huele a una primavera distinta.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Jeder Brief duftet nach einem anderen Frühling.",
    fr: "Un seul prunier ombrage le marché. Chaque lettre embaume un printemps différent.",
    zh: "一株梅树为整座集市遮阴。每封信都藏着不同的春天气息。",
    jp: "一本の梅の木が市場をすっぽり覆う。手紙ごとに違う春の香りがする。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
          amount: 1,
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
