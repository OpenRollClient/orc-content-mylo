import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Hada Viviana",
    es: "Hada Viviana",
  },
  kind: "ally",
  lineage: "faerie",
  cost: 3,
  force: 2,
  rarity: "vassal",
  printedKeywords: [],
  abilityFamilies: ["restrict-actions", "attack-or-block"],
  abilityNotes: [],
  rules: { restrictions: [{ side: "any", flags: ["MaxOneAttacker"] }] },
  source: {
    legacyId: "hada_viviana_el_reto",
    catalogueName: "HADA VIVIANA",
  },
} satisfies IMyloLocalCardEntry;
