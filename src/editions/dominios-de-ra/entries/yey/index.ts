import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Yey",
    es: "Yey",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, mira la primera carta de tu Mazo Castillo. Si es un Aliado de raza Faraón, puedes pagar 3 Oros para ponerlo en juego sin pagar su coste. Si es de otro tipo, la carta debe ser barajada.",
  flavorText:
    "Investigaré el crimen, no dejaré que la muerte del faraón pase sin ser vengada. Mi vida no es importante, la memoria sí.",
  behavior: [],
  deferredReason:
    "Requires peeking the top Castle card and branching on whether it is a Pharaoh Ally with an optional 3-Gold payment to free-play it.",
  source: {
    recordId: 1918,
    torSlug: "yey",
    catalogueName: "yey",
  },
} satisfies IMyloCardEntry;
