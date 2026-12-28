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
  abilityNotes: ["Gold moved to Paid stays there through Final and readies at its next regroup."],
  abilityTextEs:
    "En respuesta a la agrupación de Oros de tu oponente, destruye uno de tus aliados para que toda la reserva de oros oponentes, sea considerada como Oro pagado hasta el final del turno.",
  flavorText:
    "Crueles amos del Mediterráneo, asaltan pequeñas villas de oriente para vender a los jóvenes en lejanos mercados, como si fuesen telas o animales de matadero.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: "reserve",
          toZone: "paid",
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Gold"],
          },
          requireDestroyed: 1,
        },
      ],
      responseTriggers: ["regroup-phase"],
      triggerFilter: {
        side: "opposing",
      },
    },
  ],
  source: {
    recordId: 8769,
    torSlug: "traficante_de_esclavos",
    catalogueName: "traficante de esclavos",
  },
} satisfies IMyloCardEntry;
