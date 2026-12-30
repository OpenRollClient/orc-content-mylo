import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Humbaba",
    es: "Humbaba",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          optional: 1,
          target: { side: "any", area: "single", lineage: "none", kindFlags: ["Ally"], flags: [] },
          fromZones: ["Attack", "Defense"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    legacyId: "humbaba_el_reto",
    catalogueName: "HUMBABA",
  },
} satisfies IMyloLocalCardEntry;
