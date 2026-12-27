import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Barca Dorada",
    es: "Barca Dorada",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Baraja uno de tus Aliados para buscar en tu Mazo Castillo un Aliado de igual coste y ponerlo en juego sin pagar su coste.",
  flavorText:
    "Ni una lágrima saldrá de mis ojos, el camino de mi vida ha quedado atrás, es cierto, pero he construido mi lugar en la tierra de la vida eterna.",
  behavior: [],
  deferredReason:
    "Requires searching Castle for an Ally whose Gold cost equals the dynamically chosen shuffled Ally cost.",
  source: {
    recordId: 1803,
    torSlug: "barca-dorada",
    catalogueName: "barca dorada",
  },
} satisfies IMyloCardEntry;
