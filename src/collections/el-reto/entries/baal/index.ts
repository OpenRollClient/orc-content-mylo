import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Baal",
    es: "Baal",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["draw"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    legacyId: "baal_el_reto",
    catalogueName: "BAAL",
  },
} satisfies IMyloLocalCardEntry;
