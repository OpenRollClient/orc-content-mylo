import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "349",
  name: {
    en: "Cazador Invisible",
    es: "Cazador Invisible",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes buscar una carta en tu mazo castillo, ponerla en tu mano y jugarla el mismo turno. Si no es jugada, debes botar 3 cartas de tu mazo castillo.",
  flavorText:
    "Este hechizo te traera de vuelta cualquir cosa que hayas perdido",
  behavior: [],
  deferredReason:
    "Searches any card from Castle to Hand and applies a delayed End-of-Turn mill-3 self penalty if that specific searched card was not played this turn.",
  source: {
    recordId: 9206,
    torSlug: "cazador_invisible",
    catalogueName: "cazador invisible",
  },
} satisfies IMyloCardEntry;
