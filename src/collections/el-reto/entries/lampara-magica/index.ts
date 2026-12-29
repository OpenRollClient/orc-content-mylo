import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Lampara Magica",
    es: "Lampara Magica",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "move-or-reorder", "resource-cost"],
  abilityNotes: [
    "Banish this Gold from Reserve. Keep one of your bottom three Castle cards and send the others to your Graveyard.",
  ],
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      activationCosts: [{ kind: "banish-self", amount: 1, zones: ["Reserve"] }],
      operations: [
        {
          kind: "top-n-branch",
          bottomOnly: 1,
          amount: 3,
          minCount: 1,
          maxCount: 1,
          matchZone: "hand",
          missZone: "graveyard",
        },
      ],
    },
  ],
  source: {
    legacyId: "lampara_magica_el_reto",
    catalogueName: "LAMPARA MAGICA",
  },
} satisfies IMyloLocalCardEntry;
