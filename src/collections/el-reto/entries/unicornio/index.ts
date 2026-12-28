import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Unicornio",
    es: "Unicornio",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          goldMode: "virtual-pool",
          duration: "turn",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "unicornio_el_reto",
    catalogueName: "UNICORNIO",
  },
} satisfies IMyloLocalCardEntry;
