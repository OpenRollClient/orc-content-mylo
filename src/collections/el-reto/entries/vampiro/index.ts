import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Vampiro",
    es: "Vampiro",
  },
  kind: "ally",
  lineage: "vampire",
  rarity: "courtier",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [{ kind: "mill-self", amount: 2 }],
    },
  ],
  source: {
    legacyId: "vampiro_el_reto",
    catalogueName: "VAMPIRO",
  },
} satisfies IMyloLocalCardEntry;
