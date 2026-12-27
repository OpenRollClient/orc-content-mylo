import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "179",
  name: {
    en: "Goblin Conjurer",
    es: "Goblin Conjurador",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "search", "move-or-reorder"],
  abilityNotes: [
    "During your vigil, once per turn optionally pay 3 Gold to find a Talisman in your Castle and put it in hand.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y una vez por turno, puedes pagar 3 de oro para buscar un Talismán en tu mazo castillo y ponerlo en tu mano.",
  flavorText:
    "Sortilegios extraños tienen estos pequeños magos, pero realmente no son hechiceros.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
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
            kindFlags: ["Talisman"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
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
  source: {
    recordId: 1455,
    torSlug: "goblin-conjurador",
    catalogueName: "goblin conjurador",
    unityArtworkId: 579,
  },
} satisfies IMyloCardEntry;
