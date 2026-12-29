import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Ogro",
    es: "Ogro",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  source: {
    legacyId: "ogro_el_reto",
    catalogueName: "OGRO",
  },
  rules: {
    forceModifiers: [
      {
        condition: "all-opposing-allies",
        amount: -1,
        lineage: "none",
      },
    ],
  },
} satisfies IMyloLocalCardEntry;
