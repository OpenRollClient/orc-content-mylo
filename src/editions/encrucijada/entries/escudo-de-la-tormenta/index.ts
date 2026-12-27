import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "277",
  name: {
    en: "Escudo de la Tormenta",
    es: "Escudo de la Tormenta",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Escudo de Tormenta gana 2 a la fuerza. En respuesta a que el portador salga del juego, barájalo en tu Mazo Castillo.",
  flavorText:
    "Confeccionado a partir de una lágrima de Ra, barrerá con la escoria invasora y protegerá a los hijos del Ken, como lo hubiese hecho el mismo Ra.",
  behavior: [],
  deferredReason:
    "Requires Trigger.BearerLeavesPlay to bind the departing bearer as target so specifically that bearer is shuffled into Castle.",
  source: {
    recordId: 9264,
    torSlug: "escudo_de_la_tormenta",
    catalogueName: "escudo de la tormenta",
  },
} satisfies IMyloCardEntry;
