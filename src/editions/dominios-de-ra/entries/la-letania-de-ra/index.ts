import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "La Letania de Ra",
    es: "La Letania de Ra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Baraja tu Mano en tu Mazo Castillo y roba el mismo número de cartas.",
  flavorText:
    "Señor del firmamento, amo de un mañana, amo de un ayer. Mantén tu palabra firme sobre tu creación, sobre mi pequeña vida.",
  behavior: [],
  deferredReason:
    "Requires capturing the pre-shuffle Hand card count before MoveCard empties Hand so Draw draws the exact number shuffled.",
  source: {
    recordId: 1793,
    torSlug: "la-letania-de-ra",
    catalogueName: "la letania de ra",
  },
} satisfies IMyloCardEntry;
