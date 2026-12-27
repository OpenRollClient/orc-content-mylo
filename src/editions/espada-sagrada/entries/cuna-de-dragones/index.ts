import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Dragon's Cradle",
    es: "Cuna de Dragones",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "draw"],
  abilityNotes: [
    "Select 2 cards in your graveyard and shuffle them into your Castle.",
    "Optionally draw 1.",
  ],
  abilityTextEs:
    "Busca 2 cartas en tu cementerio y barájalas con tu mazo castillo. Puedes robar 1 carta.",
  flavorText:
    "La esperanza de nuevas sabidurías brota con cada recién nacido, la vida aún no se detiene para los Dragones.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 2,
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
          minCount: 2,
          maxCount: 2,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1324,
    torSlug: "cuna-de-dragones",
    catalogueName: "cuna de dragones",
    unityArtworkId: 448,
  },
} satisfies IMyloCardEntry;
