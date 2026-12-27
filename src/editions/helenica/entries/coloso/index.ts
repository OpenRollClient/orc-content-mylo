import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "184",
  name: {
    en: "Coloso",
    es: "Coloso",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Coloso, si ataca o bloquea, debe ser destruido.",
  flavorText: "Solo algo tan grande podría detener a los mismos dioses.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 1696,
    torSlug: "coloso",
    catalogueName: "coloso",
  },
} satisfies IMyloCardEntry;
