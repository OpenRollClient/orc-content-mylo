import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Pegaso",
    es: "Pegaso",
  },
  kind: "ally",
  lineage: "beast",
  rarity: "courtier",
  cost: 1,
  force: 1,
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
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "hand",
          optional: 1,
          maxCount: 1,
          exactCount: 1,
          select: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "pegaso_el_reto",
    catalogueName: "PEGASO",
  },
} satisfies IMyloLocalCardEntry;
