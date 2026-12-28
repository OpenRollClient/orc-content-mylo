import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Anchimallen",
    es: "Anchimallen",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["discard"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          random: 1,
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
    legacyId: "anchimallen_el_reto",
    catalogueName: "ANCHIMALLEN",
  },
} satisfies IMyloLocalCardEntry;
