import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "247",
  name: {
    en: "Demoledor de Amon",
    es: "Demoledor de Amon",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Talismanes oponentes que afecten a Demoledor de Amon cuestan 2 Oros adicionales. En respuesta a que Demoledor de Amon sea declarado atacante, puedes elegir un Aliado oponente en Línea de Defensa para que bloquee a Demoledor de Amón,hasta la Fase Final ese Aliado pierde su habilidad y pierde 1 a la fuerza.",
  flavorText:
    "¿Qué los Sacerdotes no saben defenderse? Mira lo que las antiguas artes me han entregado, soy el guerrero Amón. Es un placer el conocerte, ahora, prepárate para morir.",
  behavior: [],
  deferredReason:
    "Requires a target-scoped Talisman tax (+2 Gold when targeting self) and forcing a chosen opposing defending Ally to block self.",
  source: {
    recordId: 9234,
    torSlug: "demoledor_de_amon",
    catalogueName: "demoledor de amon",
  },
} satisfies IMyloCardEntry;
