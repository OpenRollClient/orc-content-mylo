import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Esfinge",
    es: "Esfinge",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["BlockOnly"],
  },
  source: {
    legacyId: "esfinge_el_reto",
    catalogueName: "ESFINGE",
  },
} satisfies IMyloLocalCardEntry;
