import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Daga de Bastet",
    es: "Daga de Bastet",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes desterrar Daga de Bastet para buscar una carta de Aliado de raza Sacerdote de coste 4 o menos en tu Mazo Castillo o en tu Cementerio y ponerlo en tu Mano.",
  flavorText:
    "Mi alma es tuya, la gloria de ser libre, la pasión de ser yo misma , señora de mis actos.",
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
            lineage: "priest",
            flags: [],
            zones: ["Castle", "Graveyard"],
            kindFlags: ["Ally"],
            maxCost: 4,
          },
          fromZones: ["Castle", "Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1882,
    torSlug: "daga-de-bastet",
    catalogueName: "daga de bastet",
  },
} satisfies IMyloCardEntry;
