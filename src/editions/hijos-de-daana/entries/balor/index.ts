import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Balor",
    es: "Balor",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia puedes nombrar una carta, busca las copias de esa carta en tu Cementerio y barájalas en tu Mazo Castillo. Balor sólo puede ser bloqueado por Lugh. Carta única.",
  flavorText: "El amo de la muerte teme a un solo ser: Lugh, su nieto.",
  behavior: [],
  deferredReason: "Restrict blockers to a named Ally.",
  source: {
    recordId: 8872,
    torSlug: "balor",
    catalogueName: "balor",
  },
} satisfies IMyloCardEntry;
