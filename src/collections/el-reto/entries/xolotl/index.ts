import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Xolotl",
    es: "Xolotl",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            minForce: 4,
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "xolotl_el_reto",
    catalogueName: "XOLOTL",
  },
} satisfies IMyloLocalCardEntry;
