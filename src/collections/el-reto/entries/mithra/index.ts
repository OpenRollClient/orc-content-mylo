import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Mithra",
    es: "Mithra",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 0,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "destroy"],
  abilityNotes: ["Pay the entry cost with two Gold cards already in play."],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      activationCosts: [
        {
          kind: "destroy-own-gold",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    legacyId: "mithra_el_reto",
    catalogueName: "MITHRA",
  },
} satisfies IMyloLocalCardEntry;
