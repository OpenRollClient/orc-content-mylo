import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Arde Troya",
    es: "Arde Troya",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Anula o cancela una carta que afecte a los Oros en juego. Si la carta es cancelada, destrúyela. Si juegas Arde Troya en el turno oponente, éste pasa directamente a la Fase Final.",
  flavorText:
    "Por el amor a una mujer se incendia la hermosa ciudad de mármol, ya es tarde para la culpa y el arrepentimiento.",
  behavior: [],
  deferredReason:
    "Requires filtering plays/abilities by operation semantics (affecting Golds in play) plus skipping the opponent turn directly into Final Phase.",
  source: {
    recordId: 1557,
    torSlug: "arde-troya",
    catalogueName: "arde troya",
  },
} satisfies IMyloCardEntry;
