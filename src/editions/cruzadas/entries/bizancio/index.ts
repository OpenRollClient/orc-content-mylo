import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Bizancio",
    es: "Bizancio",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu Mazo Castillo se quede sin cartas, destierra a Bizancio para regresar la primera carta de tu Cementerio a tu Mazo Castillo.",
  flavorText:
    "La hermosa capital de Constantinopla, en tu memoria quedará grabada, como las cicatrices de tu alma.",
  behavior: [],
  deferredReason:
    "Requires an interrupt window when own Castle reaches 0 cards before match loss and deterministic top-of-Graveyard targeting.",
  source: {
    recordId: 8767,
    torSlug: "bizancio",
    catalogueName: "bizancio",
  },
} satisfies IMyloCardEntry;
