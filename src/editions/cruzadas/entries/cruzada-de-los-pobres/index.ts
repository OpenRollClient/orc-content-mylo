import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Cruzada de los Pobres",
    es: "Cruzada de los Pobres",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu fase de vigilia, si todos tus aliados en juego tienen fuerza 2 ó menos, puedes destruirlos y tu oponente no podrá atacar el próximo turno.",
  flavorText:
    "¿Qué fue de esas almas puras que partieron en busca de Tierra Santa?.",
  behavior: [],
  deferredReason:
    "Requires a universal condition verifying that every own Ally in play has Force <= 2.",
  source: {
    recordId: 8793,
    torSlug: "cruzada_de_los_pobres",
    catalogueName: "cruzada de los pobres",
  },
} satisfies IMyloCardEntry;
