import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Mastin Oscuro",
    es: "Mastin Oscuro",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 4,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Mastín Oscuro es declarado atacante, no puede ser acompañado por otro Aliado.",
  flavorText:
    "Malignos, independientes y feroces, hay pocas cosas más peligrosas en este mundo.",
  rules: {
    combatFlags: ["OnlyDeclaredAttacker"],
  },
  behavior: [],
  source: {
    recordId: 8946,
    torSlug: "mastin_oscuro",
    catalogueName: "mastin oscuro",
  },
} satisfies IMyloCardEntry;
