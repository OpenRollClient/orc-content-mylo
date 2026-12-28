import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Sigurd",
    es: "Sigurd",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "Retaliate against the opposing card responsible for destruction if it remains in play.",
  ],
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          binding: "event-card",
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["AllPlay"],
          },
        },
      ],
      triggerFilter: {
        side: "opposing",
      },
    },
  ],
  source: {
    legacyId: "sigurd_el_reto",
    catalogueName: "SIGURD",
  },
} satisfies IMyloLocalCardEntry;
