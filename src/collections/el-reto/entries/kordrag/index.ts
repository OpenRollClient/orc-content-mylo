import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Kordrag",
    es: "Kordrag",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["change-type-or-race"],
  abilityNotes: [],
  rules: {
    grantAllyLineage: "knight",
  },
  source: {
    legacyId: "kordrag_el_reto",
    catalogueName: "KORDRAG",
  },
} satisfies IMyloLocalCardEntry;
