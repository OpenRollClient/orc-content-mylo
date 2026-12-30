import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Venganza",
    es: "Venganza",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["mill", "uniqueness"],
  abilityNotes: [
    "Ra Anniversary. Two Gold response to a rival ability affecting their own card. Mill six.",
  ],
  abilityTextEs:
    "En respuesta a que tu oponente juegue o active una Habilidad que afecte una de sus cartas, juega Venganza para que tu oponente bote 6 cartas. Carta Única.",
  flavorText:
    "Horus vengará la muerte de su padre, no impora si esto destruye al firmamento o aniquila al paraíso. El mal debe ser detenido y jamás perdonado.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 6,
        },
      ],
      responseTriggers: ["card-play", "ability-activation"],
      triggerFilter: {
        side: "opposing",
      },
      responseTarget: {
        side: "opposing",
        zones: ["AllPlay"],
      },
    },
  ],
  rules: {
    flags: ["Unique"],
  },
  source: {
    recordId: 1796,
    torSlug: "venganza",
    catalogueName: "venganza",
  },
} satisfies IMyloCardEntry;
