import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "San Juan de Acre",
    es: "San Juan de Acre",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a realizar tu bloqueo, paga 1 de Oro para que San Juan de Acre se convierta en un aliado bloqueador raza Caballero de fuerza 4. Al finalizar el turno, si no es destruido vuelve a ser u Tótem.",
  flavorText:
    "Detrás de sus murallas nos sentimos protegidos, aunque el enemigo nos espera afuera, listo para borrarnos del mapa.",
  behavior: [],
  deferredReason:
    "Requires animating a Totem into a blocking Knight Ally during opponent combat and reverting both kind and zone (Defense back to Support) at end of opponent turn.",
  source: {
    recordId: 8766,
    torSlug: "san_juan_de_acre",
    catalogueName: "san juan de acre",
  },
} satisfies IMyloCardEntry;
