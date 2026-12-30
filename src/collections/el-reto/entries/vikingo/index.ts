import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Vikingo",
    es: "Vikingo",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "restrict-actions"],
  abilityNotes: [],
  rules: {
    flags: ["Unique"],
    auras: [{ side: "any", kindFlags: ["Talisman"], denyPlays: 1 }],
  },
  source: {
    legacyId: "vikingo_el_reto",
    catalogueName: "VIKINGO",
  },
} satisfies IMyloLocalCardEntry;
