import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Guerrero Celtibero",
    es: "Guerrero Celtibero",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Guerrero Celtibero debe atacar todos los turnos en que pueda hacerlo.",
  flavorText:
    "En Bispania, una raza indomable combatirá hasta el fin, cuando el fuego consuma su espíritu.",
  rules: {
    combatFlags: ["MustAttack"],
  },
  behavior: [],
  source: {
    recordId: 8961,
    torSlug: "guerrero_celtibero",
    catalogueName: "guerrero celtibero",
  },
} satisfies IMyloCardEntry;
