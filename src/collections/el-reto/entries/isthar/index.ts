import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Isthar",
    es: "Isthar",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "move-or-reorder"],
  abilityNotes: [],
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
          fromZones: ["Attack"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    legacyId: "isthar_el_reto",
    catalogueName: "ISTHAR",
  },
} satisfies IMyloLocalCardEntry;
