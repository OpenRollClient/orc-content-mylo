import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Trauko",
    es: "Trauko",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  source: {
    legacyId: "trauko_el_reto",
    catalogueName: "TRAUKO",
  },
} satisfies IMyloLocalCardEntry;
