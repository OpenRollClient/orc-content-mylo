import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Seth",
    es: "Seth",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 1,
          dynamicAmount: "opposing-hand-count",
          fromZones: "hand",
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "seth_el_reto",
    catalogueName: "SETH",
  },
} satisfies IMyloLocalCardEntry;
