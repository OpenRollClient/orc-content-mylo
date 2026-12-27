import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Isis",
    es: "Isis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes desterrar las 3 cartas superiores de tu Mazo Castillo para buscar 1 carta en tu Mazo Castillo y ponerla en tu Mano.",
  flavorText:
    "Caminé los rumbos más oscuros para traerte de vuelta, esposo mío. Juntos conduciremos a los humanos otra vez hasta una era de magia y poder.",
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
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 3,
          zones: ["Castle"],
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1758,
    torSlug: "isis",
    catalogueName: "isis",
  },
} satisfies IMyloCardEntry;
