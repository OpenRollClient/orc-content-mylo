import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Rey Midas",
    es: "Rey Midas",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["generate-resource"],
  abilityNotes: ["Add one temporary Gold to the pool on entry."],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          goldMode: "virtual-pool",
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "rey_midas_el_reto",
    catalogueName: "REY MIDAS",
  },
} satisfies IMyloLocalCardEntry;
