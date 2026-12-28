import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Cizin",
    es: "Cizin",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: 0,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Count both reserve and paid Gold. Virtual Gold has no card to count.",
  ],
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-gold-in-play",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  source: {
    legacyId: "cizin_el_reto",
    catalogueName: "CIZIN",
  },
} satisfies IMyloLocalCardEntry;
