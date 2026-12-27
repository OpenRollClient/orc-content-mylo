import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Arca de la Alianza",
    es: "Arca de la Alianza",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a finalizar un turno. Juega Arca de la Alianza y devuelve al juego a todos tus aliados, armas, oros y tótem destruidos en este turno. Carta Única.",
  flavorText:
    "Cuando la reliquia apareció, los caballeros se abalanzaron contra su enemigo, como si estuviesen siendo ayudado por todos los santos del cielo.",
  behavior: [],
  deferredReason:
    "Requires an EndTurn response window and tracking/restoring all own permanents destroyed specifically during the current turn.",
  source: {
    recordId: 8736,
    torSlug: "arca_de_la_alianza",
    catalogueName: "arca de la alianza",
  },
} satisfies IMyloCardEntry;
