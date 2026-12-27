import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "255",
  name: {
    en: "Pwyll",
    es: "Pwyll",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Pwyll esté en juego, no se podrá declarar ataque. En respuesta a que Pwyll sea enviado al Cementerio o Zona de Destierro desde el juego, puedes pagar su coste para ponerlo en tu Línea de Defensa.",
  flavorText:
    "El rey de Dyfed tiene un sueño brillante, construir un reino justo y libre de invasiones.",
  behavior: [],
  deferredReason:
    "Pay this card's Gold cost on leaving play to return it to the defense line.",
  source: {
    recordId: 9112,
    torSlug: "pwyll",
    catalogueName: "pwyll",
  },
} satisfies IMyloCardEntry;
