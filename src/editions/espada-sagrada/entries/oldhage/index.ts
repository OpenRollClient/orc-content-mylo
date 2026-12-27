import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "137",
  name: {
    en: "Oldhenge",
    es: "Oldhenge",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "mill", "search", "move-or-reorder"],
  abilityNotes: [
    "During your vigil, optionally pay 2 Gold and mill 1 from your Castle to find a Totem in that Castle and put it in hand.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, puedes pagar 2 de oro y botar 1 carta para buscar un Tótem en tu mazo castillo y ponerlo en tu mano.",
  flavorText:
    "Si oyes hablar a los bosques, eres libre de tus ataduras de hombre.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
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
            kindFlags: ["Totem"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      usesPerTurn: 50,
      activationCosts: [
        {
          kind: "mill-self",
          amount: 1,
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1413,
    torSlug: "oldhage",
    catalogueName: "oldhage",
    unityArtworkId: 537,
  },
} satisfies IMyloCardEntry;
