import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Chon-chon",
    es: "Chon-chon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    legacyId: "chon-chon_el_reto",
    catalogueName: "CHON-CHON",
  },
} satisfies IMyloLocalCardEntry;
