import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Beowulf",
    es: "Beowulf",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "When this Ally attacks with at least two Knights under your control, including itself, it gains 2 Force for the turn.",
  ],
  source: {
    legacyId: "beowulf_el_reto",
    catalogueName: "BEOWULF",
  },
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
      condition: {
        kind: "has-own-lineage-count",
        lineage: "knight",
        count: 2,
      },
    },
  ],
} satisfies IMyloLocalCardEntry;
