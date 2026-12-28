import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Caro",
    es: "Caro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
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
    legacyId: "icaro_el_reto",
    catalogueName: "CARO",
  },
} satisfies IMyloLocalCardEntry;
