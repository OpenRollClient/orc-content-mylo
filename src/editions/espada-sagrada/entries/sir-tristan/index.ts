import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Sir Tristan",
    es: "Sir Tristan",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, select a card from your graveyard and move it to hand.",
  ],
  abilityTextEs:
    "Cuando Sir Tristán entra en juego, busca una carta en tu cementerio y pónla en tu mano.",
  flavorText:
    "Si se es fuerte, se debe ser justo, se debe ser generoso. Un caballero es mucho más que un guerrero.",
  behavior: [
    {
      trigger: "enter",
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
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1282,
    torSlug: "sir-tristan",
    catalogueName: "sir tristan",
    unityArtworkId: 406,
  },
} satisfies IMyloCardEntry;
