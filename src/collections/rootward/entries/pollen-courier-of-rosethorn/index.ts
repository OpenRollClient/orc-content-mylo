import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Pollen Courier of Rosethorn",
    es: "Correo del polen de Rosalzarza",
    de: "Pollenbote von Rosendorn",
    fr: "Messager du pollen de Roncefleur",
    zh: "蔷棘堡的花粉信使",
    jp: "茨の砦の花粉の飛脚",
  },
  flavor: {
    en: "The watchtower blooms in winter. Every letter smells of a different spring.",
    es: "La atalaya florece en invierno. Cada carta huele a una primavera distinta.",
    de: "Der Wachturm blüht im Winter. Jeder Brief duftet nach einem anderen Frühling.",
    fr: "La tour de guet fleurit en hiver. Chaque lettre embaume un printemps différent.",
    zh: "望楼在严冬开花。每封信都藏着不同的春天气息。",
    jp: "冬になると物見塔に花が咲く。手紙ごとに違う春の香りがする。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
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
          amount: 3,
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
