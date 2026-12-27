import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "242",
  name: {
    en: "Neferite I",
    es: "Neferite I",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Única. En tu Fase de Vigilia, sólo una vez por turno, puedes desterrar tantas cartas de tu Cementerio como coste tenga una carta en juego para desterrarla.",
  flavorText:
    "No quedan muchos para seguir mi camino, pero mi pueblo debe seguir existiendo, viviendo en su propio país. Nunca dejaré a los persas entrar mientras viva.",
  behavior: [],
  deferredReason:
    "Requires a variable activation cost banishing X cards from Graveyard equal to the chosen in-play target Gold cost.",
  source: {
    recordId: 9229,
    torSlug: "neferite_i",
    catalogueName: "neferite i",
  },
} satisfies IMyloCardEntry;
