import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Serpiente Emplumada",
    es: "Serpiente Emplumada",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: 1,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
  source: {
    legacyId: "serpiente_emplumada_el_reto",
    catalogueName: "SERPIENTE EMPLUMADA",
  },
} satisfies IMyloLocalCardEntry;
