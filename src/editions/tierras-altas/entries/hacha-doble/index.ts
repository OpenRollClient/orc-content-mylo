import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "362",
  name: {
    en: "Hacha Doble",
    es: "Hacha Doble",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El aliado oponente que destruya al portador de hacha doble, no hace da–o al mazo castillo.",
  flavorText:
    "Corran peque–os humanos mi poder es demasiado para ustedes y sus peque–os reinos",
  rules: {
    bearer: {
      noOverflow: 1,
    },
  },
  behavior: [],
  source: {
    recordId: 9219,
    torSlug: "hacha_doble",
    catalogueName: "hacha doble",
  },
} satisfies IMyloCardEntry;
