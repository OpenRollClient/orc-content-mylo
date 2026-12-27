import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "188",
  name: {
    en: "Road to Avalon",
    es: "Camino a Ávalon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "move-or-reorder"],
  abilityNotes: [
    "Destroy your own Ally to shuffle 1 card from your graveyard into your Castle.",
  ],
  abilityTextEs:
    "Destruye 1 de tus Aliados para barajar 1 carta de tu cementerio en tu mazo castillo.",
  flavorText:
    "Una tierra lejana será el hogar de los seres mágicos, su camino está lleno de aventuras y peligros.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1464,
    torSlug: "camino-a-valon",
    catalogueName: "camino a valon",
    unityArtworkId: 588,
  },
} satisfies IMyloCardEntry;
