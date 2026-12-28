import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Berserker",
    es: "Berserker",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["Standard blockers cannot intercept this attacker."],
  rules: {
    flags: ["Unblockable"],
  },
  source: {
    legacyId: "berserker_el_reto",
    catalogueName: "BERSERKER",
  },
} satisfies IMyloLocalCardEntry;
