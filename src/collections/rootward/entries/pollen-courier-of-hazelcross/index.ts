import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Pollen Courier of Hazelcross",
    es: "Correo del polen de Cruceavellano",
    de: "Pollenbote von Haselkreuz",
    fr: "Messager du pollen de Croix-Noisette",
    zh: "榛木关的花粉信使",
    jp: "榛の辻の花粉の飛脚",
  },
  flavor: {
    en: "Two roads cross on a living branch. Every letter smells of a different spring.",
    es: "Dos caminos se cruzan en una rama viva. Cada carta huele a una primavera distinta.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Jeder Brief duftet nach einem anderen Frühling.",
    fr: "Deux chemins se croisent sur une branche vivante. Chaque lettre embaume un printemps différent.",
    zh: "两条路在活树枝上交会。每封信都藏着不同的春天气息。",
    jp: "生きた枝の上で二つの道が交わる。手紙ごとに違う春の香りがする。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
