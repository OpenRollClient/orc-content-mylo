import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "363",
  name: {
    en: "Escudo Ptolemaico",
    es: "Escudo Ptolemaico",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador no puede ser barajado.",
  rules: {
    combatFlags: ["BearerCannotBeShuffled"],
  },
  behavior: [],
  source: {
    recordId: 9350,
    torSlug: "escudo_ptolemaico",
    catalogueName: "escudo ptolemaico",
  },
} satisfies IMyloCardEntry;
