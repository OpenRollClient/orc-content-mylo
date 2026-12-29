import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "116",
  name: {
    en: "Minotauro",
    es: "Minotauro",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-kind",
        amount: 1,
        lineage: "none",
        kindFlags: ["Ally"],
      },
    ],
  },
  abilityNotes: [],
  source: {
    legacyId: "minotauro_el_reto",
    catalogueName: "MINOTAURO",
  },
} satisfies IMyloLocalCardEntry;
