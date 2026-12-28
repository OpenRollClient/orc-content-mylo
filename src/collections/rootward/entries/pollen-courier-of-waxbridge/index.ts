import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Pollen Courier of Waxbridge",
    es: "Correo del polen de Puentecera",
    de: "Pollenbote von Wachsbrück",
    fr: "Messager du pollen de Pont-de-Cire",
    zh: "蜡桥的花粉信使",
    jp: "蜜蝋橋の花粉の飛脚",
  },
  flavor: {
    en: "The bees mend the bridge each night. Every letter smells of a different spring.",
    es: "Las abejas reparan el puente cada noche. Cada carta huele a una primavera distinta.",
    de: "Nachts flicken die Bienen die Brücke. Jeder Brief duftet nach einem anderen Frühling.",
    fr: "Chaque nuit, les abeilles réparent le pont. Chaque lettre embaume un printemps différent.",
    zh: "每晚，蜜蜂都会修补桥面。每封信都藏着不同的春天气息。",
    jp: "夜ごと蜜蜂が橋を繕う。手紙ごとに違う春の香りがする。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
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
          amount: 3,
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
