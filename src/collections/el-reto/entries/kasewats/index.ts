import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Kasewats",
    es: "Kasewats",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "Include this ally in the attack declaration whenever it is able to attack.",
  ],
  rules: {
    combatFlags: ["MustAttack"],
    combat: {
      requireDeclaration: 1,
    },
  },
  source: {
    legacyId: "kasewats_el_reto",
    catalogueName: "KASEWATS",
  },
} satisfies IMyloLocalCardEntry;
