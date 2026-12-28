import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Pollen Courier of Thistlegate",
    es: "Correo del polen de Portacardos",
    de: "Pollenbote von Disteltor",
    fr: "Messager du pollen de Porte-Chardon",
    zh: "蓟门的花粉信使",
    jp: "薊の門の花粉の飛脚",
  },
  flavor: {
    en: "At dusk the gates fold like petals. Every letter smells of a different spring.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Cada carta huele a una primavera distinta.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Jeder Brief duftet nach einem anderen Frühling.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Chaque lettre embaume un printemps différent.",
    zh: "暮色中，城门像花瓣一样合拢。每封信都藏着不同的春天气息。",
    jp: "日暮れには門が花びらのように閉じる。手紙ごとに違う春の香りがする。",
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
  cost: 4,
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
