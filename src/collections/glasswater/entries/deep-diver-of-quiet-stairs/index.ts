import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Deep Diver of Quiet Stairs",
    es: "Buzo del abismo de Gradas Mudas",
    de: "Tiefentaucher von Stillstiege",
    fr: "Plongeur des abysses de Marche-Muette",
    zh: "静阶的深潜者",
    jp: "静寂の階の深淵の潜り手",
  },
  flavor: {
    en: "The last step leads into the sky. A single tug means home.",
    es: "El último peldaño da al cielo. Un tirón significa volver a casa.",
    de: "Die letzte Stufe führt in den Himmel. Ein Ruck heißt Heimkehr.",
    fr: "La dernière marche débouche sur le ciel. Une secousse signifie le retour.",
    zh: "最后一级台阶通往天空。拉一下绳子，就是回家。",
    jp: "最後の一段は空へ続く。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
