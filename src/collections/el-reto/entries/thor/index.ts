import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Thor",
    es: "Thor",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: 6,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "destroy"],
  abilityNotes: [],
  rules: { flags: ["Unique"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 2,
          select: 1,
          exactCount: 1,
          maxCount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "thor_el_reto",
    catalogueName: "THOR",
  },
} satisfies IMyloLocalCardEntry;
