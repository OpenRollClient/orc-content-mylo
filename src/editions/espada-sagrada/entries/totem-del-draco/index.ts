import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "211",
  name: {
    en: "Drake Totem",
    es: "Tótem del Draco",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "Whenever you play a Dragon, optionally find a card in your graveyard and shuffle it into your Castle.",
  ],
  abilityTextEs:
    "Cada vez que bajes un Dragón, puedes buscar una carta de tu cementerio y barajarla con tu mazo castillo.",
  flavorText:
    "Seres únicos elevan sus cantos a dioses que ya parecen dormidos.",
  behavior: [
    {
      trigger: "own-play",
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
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      triggerFilter: {
        kindFlags: ["Ally"],
        lineage: "dragon",
      },
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1487,
    torSlug: "totem-del-draco",
    catalogueName: "totem del draco",
    unityArtworkId: 611,
  },
} satisfies IMyloCardEntry;
