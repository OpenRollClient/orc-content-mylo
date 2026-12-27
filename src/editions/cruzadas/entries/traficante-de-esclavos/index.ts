import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Traficante de Esclavos",
    es: "Traficante de Esclavos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la agrupación de Oros de tu oponente, destruye uno de tus aliados para que toda la reserva de oros oponentes, sea considerada como Oro pagado hasta el final del turno.",
  flavorText:
    "Crueles amos del Mediterráneo, asaltan pequeñas villas de oriente para vender a los jóvenes en lejanos mercados, como si fuesen telas o animales de matadero.",
  behavior: [],
  deferredReason:
    "Requires a response window during opponent Gold Regroup phase, which is not a ResponseTriggerKind in the engine.",
  source: {
    recordId: 8769,
    torSlug: "traficante_de_esclavos",
    catalogueName: "traficante de esclavos",
  },
} satisfies IMyloCardEntry;
