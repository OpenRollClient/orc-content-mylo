import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "212",
  name: {
    en: "Argusthat",
    es: "Argusthat",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "search", "move-or-reorder"],
  abilityNotes: [
    "During your vigil, once per turn optionally pay 2 Gold to find an Ally in your graveyard and shuffle it into your Castle.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y una vez por turno, puedes pagar 2 de oro para buscar un Aliado en tu cementerio y barajarlo con tu mazo castillo.",
  flavorText: "La cuna de aquellos seres nacidos de la magia.",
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
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1488,
    torSlug: "argusthat",
    catalogueName: "argusthat",
    unityArtworkId: 612,
  },
} satisfies IMyloCardEntry;
