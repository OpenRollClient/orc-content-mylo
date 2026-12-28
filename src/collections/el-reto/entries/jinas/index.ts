import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Jinas",
    es: "Jinas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 6,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    legacyId: "jinas_el_reto",
    catalogueName: "JINAS",
  },
} satisfies IMyloLocalCardEntry;
