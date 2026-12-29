import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Zeus",
    es: "Zeus",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["draw", "uniqueness"],
  abilityNotes: [],
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 6,
          fromZones: "castle",
        },
      ],
    },
  ],
  source: {
    legacyId: "zeus_el_reto",
    catalogueName: "ZEUS",
  },
} satisfies IMyloLocalCardEntry;
