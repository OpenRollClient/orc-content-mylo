import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "213",
  name: {
    en: "Baston de Hequet",
    es: "Baston de Hequet",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes buscar un Arma en tu Mazo Castillo y ponerla en tu Mano.",
  flavorText:
    "Magia y misterio...Sí, pero más que eso, poder puro. Es lo que construyó mi reina y le entregó a los dioses de la luz para que se defiendan.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1961,
    torSlug: "baston-de-hequet",
    catalogueName: "baston de hequet",
  },
} satisfies IMyloCardEntry;
