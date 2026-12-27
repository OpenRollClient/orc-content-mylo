import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "199",
  name: {
    en: "Dioses del Arbol",
    es: "Dioses del Arbol",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Nombra un tipo de carta y muestra la carta superior de tu Mazo Castillo, si es de ese tipo, puedes ver la Mano de tu oponente. La carta mostrada debe ser barajada.",
  flavorText:
    "Si me hablas te daré la respuesta, puedo ser pequeña, pero he vivido más tiempo que los poderosos señores del cielo.",
  behavior: [],
  deferredReason:
    "Requires gating RevealCards strictly on RevealedMatchCount >= 1 (RevealCards currently clamps count to >= 1 even on a miss).",
  source: {
    recordId: 1947,
    torSlug: "dioses-del-arbol",
    catalogueName: "dioses del arbol",
  },
} satisfies IMyloCardEntry;
