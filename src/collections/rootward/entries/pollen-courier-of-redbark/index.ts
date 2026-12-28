import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Pollen Courier of Redbark",
    es: "Correo del polen de Cortezaroja",
    de: "Pollenbote von Rotrinde",
    fr: "Messager du pollen de Rouge-Écorce",
    zh: "赤皮村的花粉信使",
    jp: "赤樹の村の花粉の飛脚",
  },
  flavor: {
    en: "The infirmary smells of hot resin. Every letter smells of a different spring.",
    es: "La enfermería huele a resina caliente. Cada carta huele a una primavera distinta.",
    de: "Die Krankenstube duftet nach warmem Harz. Jeder Brief duftet nach einem anderen Frühling.",
    fr: "L’infirmerie sent la résine chaude. Chaque lettre embaume un printemps différent.",
    zh: "医舍里弥漫着热树脂的清香。每封信都藏着不同的春天气息。",
    jp: "療養所には温めた樹脂の香りが漂う。手紙ごとに違う春の香りがする。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
