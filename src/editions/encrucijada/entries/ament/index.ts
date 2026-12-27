import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "252",
  name: {
    en: "Ament",
    es: "Ament",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "No se pueden barajar cartas del Cementerio en el Mazo Castillo.",
  flavorText:
    "Mi misión es seguir a Aker, limpiaré las lágrimas de aquel que ha caido, incluso los muertos necesitan consuelo.",
  behavior: [],
  deferredReason:
    "Requires a continuous NoShuffleFromGraveyard restriction preventing Graveyard-to-Castle shuffling.",
  source: {
    recordId: 9239,
    torSlug: "ament",
    catalogueName: "ament",
  },
} satisfies IMyloCardEntry;
