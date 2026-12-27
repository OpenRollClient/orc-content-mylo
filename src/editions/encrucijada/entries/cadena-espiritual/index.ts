import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "258",
  name: {
    en: "Cadena Espiritual",
    es: "Cadena Espiritual",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Envía todas las cartas desde tu Zona de Destierro hacia tu Cementerio.",
  flavorText:
    "Ahora estamos unidos Faraón, no lo olvides, aunque Egipto se venga abajo, tú serás mi hermano, mis ojos en la tierra y el lider de mis legiones.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Banished"],
            kindFlags: ["Any"],
          },
          fromZones: ["Banished"],
          toZone: "graveyard",
        },
      ],
    },
  ],
  source: {
    recordId: 9245,
    torSlug: "cadena_espiritual",
    catalogueName: "cadena espiritual",
  },
} satisfies IMyloCardEntry;
