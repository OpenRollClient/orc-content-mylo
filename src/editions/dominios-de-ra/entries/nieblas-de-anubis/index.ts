import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "192",
  name: {
    en: "Nieblas de Anubis",
    es: "Nieblas de Anubis",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente juega Nieblas de Anubis para tomar de su Cementerio un Aliado de fuerza 3 o menos y pónlo en tu Línea de Defensa, sin pagar su coste. Este Aliado puede ser declarado bloqueador en la Fase Final debe ser destruido.",
  flavorText:
    "El misterioso señor de estas tierras esconde un secreto enorme: el parpadeo de la vida y la muerte... Verás como un fantasma aparece en la niebla, quizás lo reconozcas, eres tú... Si no sigues los preceptos de Ra.",
  behavior: [],
  deferredReason:
    "Requires scheduling EndTurn destruction specifically on the dynamically reanimated Graveyard Ally.",
  source: {
    recordId: 1940,
    torSlug: "nieblas-de-anubis",
    catalogueName: "nieblas de anubis",
  },
} satisfies IMyloCardEntry;
