import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "278",
  name: {
    en: "Ogham",
    es: "Ogham",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "generate-resource", "uniqueness"],
  abilityNotes: [
    "Move Ogham from Reserve to Paid to generate two Gold for Totem plays this turn. The one-copy limit remains in effect.",
  ],
  abilityTextEs: "Errata.",
  goldValue: 1,
  rules: {
    flags: ["Unique", "ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      activationCosts: [{ kind: "pay-self-gold", amount: 1 }],
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          goldMode: "virtual-pool",
          duration: "turn",
          restrictedKindFlags: ["Totem"],
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 9135,
    torSlug: "ogham",
    catalogueName: "ogham",
  },
} satisfies IMyloCardEntry;
