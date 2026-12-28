import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Ek Chuah",
    es: "Ek Chuah",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  rules: {
    combat: {
      allMustAttack: 1,
    },
  },
  source: {
    legacyId: "ek_chuah_el_reto",
    catalogueName: "EK CHUAH",
  },
} satisfies IMyloLocalCardEntry;
