import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Quetzalcoatl",
    es: "Quetzalcoatl",
  },
  kind: "ally",
  lineage: "dragon",
  cost: 5,
  force: 6,
  rarity: "royal",
  printedKeywords: [],
  abilityFamilies: ["discard", "draw"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [{ kind: "draw", amount: 4, discardBothHandsFirst: 1 }],
    },
  ],
  source: {
    legacyId: "quetzalcoatl_el_reto",
    catalogueName: "QUETZALCOATL",
  },
} satisfies IMyloLocalCardEntry;
