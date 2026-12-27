import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "302",
  name: {
    en: "Robar la Memoria",
    es: "Robar la Memoria",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes copiar la habilidad de un Talismán del Cementerio oponente y jugarlo sin pagar su coste.",
  flavorText:
    "Hijo de la luz, debes darme tus recuerdos, es tiempo que le des tu poder a un señor de las sombras.",
  behavior: [],
  deferredReason:
    "Copies and casts the ability of a Talisman from the opposing Graveyard without paying its cost (Operation.CopyCard only copies Allies in play).",
  source: {
    recordId: 9159,
    torSlug: "robar_la_memoria",
    catalogueName: "robar la memoria",
  },
} satisfies IMyloCardEntry;
