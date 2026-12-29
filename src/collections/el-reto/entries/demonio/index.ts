import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Demonio",
    es: "Demonio",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: 6,
  printedKeywords: ["Unique"],
  abilityFamilies: ["mill", "resource-cost", "uniqueness"],
  abilityNotes: [],
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      activationCosts: [
        {
          kind: "mill-self",
          amount: 4,
        },
      ],
    },
  ],
  source: {
    legacyId: "demonio_el_reto",
    catalogueName: "DEMONIO",
  },
} satisfies IMyloLocalCardEntry;
