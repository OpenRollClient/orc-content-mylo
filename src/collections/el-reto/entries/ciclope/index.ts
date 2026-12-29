import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "065",
  name: {
    en: "Ciclope",
    es: "Ciclope",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["discard", "uniqueness"],
  abilityNotes: [],
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      banishOnPlay: 1,
      operations: [
        {
          kind: "discard-cards",
          amount: 2,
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
    legacyId: "ciclope_el_reto",
    catalogueName: "CICLOPE",
  },
} satisfies IMyloLocalCardEntry;
