import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Fenrir",
    es: "Fenrir",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  rules: {
    combat: {
      minCompanions: 2,
    },
  },
  source: {
    legacyId: "fenrir_el_reto",
    catalogueName: "FENRIR",
  },
} satisfies IMyloLocalCardEntry;
