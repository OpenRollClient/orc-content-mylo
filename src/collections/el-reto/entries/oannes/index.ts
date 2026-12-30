import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Oannes",
    es: "Oannes",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["draw"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    legacyId: "oannes_el_reto",
    catalogueName: "OANNES",
  },
} satisfies IMyloLocalCardEntry;
