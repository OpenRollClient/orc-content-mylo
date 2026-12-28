import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "El Basajaun",
    es: "El Basajaun",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: ["Challenger"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Challenger"],
  },
  source: {
    legacyId: "el_basajaun_el_reto",
    catalogueName: "EL BASAJAUN",
  },
} satisfies IMyloLocalCardEntry;
