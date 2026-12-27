import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "164",
  name: {
    en: "Triton",
    es: "Triton",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cada vez que Tritón entre o salga del juego, puedes robar 1 carta.",
  flavorText:
    "Uno de los más poderosos hijos de Poseidón, quizás tambien es más peligroso.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1676,
    torSlug: "triton",
    catalogueName: "triton",
  },
} satisfies IMyloCardEntry;
