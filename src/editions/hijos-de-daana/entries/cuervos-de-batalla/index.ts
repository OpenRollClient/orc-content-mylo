import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "132",
  name: {
    en: "Cuervos de Batalla",
    es: "Cuervos de Batalla",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase Final, juega Cuervos de Batalla para desterrar todos los Aliados que hayan sido destruidos.",
  flavorText:
    "Morrigan deja volar a sus aves, carroñeras que devoran a quienes caen en batalla.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "banished",
          target: {
            side: "any",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            destroyedThisTurn: 1,
          },
        },
      ],
      responseTriggers: ["final-phase"],
      triggerFilter: {
        side: "any",
      },
    },
  ],
  source: {
    recordId: 8989,
    torSlug: "cuervos_de_batalla",
    catalogueName: "cuervos de batalla",
  },
} satisfies IMyloCardEntry;
