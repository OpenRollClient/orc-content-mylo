import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Lir",
    es: "Lir",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Lir sólo puede ser declarado atacante si es acompañado por dos Aliados.",
  flavorText:
    "Por un tiempo reinaste Eter-Na-Oge buen rey, pero la tristeza comió de tu plato y el dolor bebió de tu vino.",
  behavior: [],
  deferredReason:
    "Needs attack-declaration minimum co-attacker count of 2 other Allies; CannotAttackAlone only requires 1 co-attacker.",
  source: {
    recordId: 8940,
    torSlug: "lir",
    catalogueName: "lir",
  },
} satisfies IMyloCardEntry;
