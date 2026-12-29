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
  cost: 2,
  force: null,
  printedKeywords: ["Unique"],
  original: { kind: "talisman", printedKeywords: [] },
  rules: { flags: ["Unique"] },
  abilityFamilies: ["search", "move-or-reorder", "draw", "uniqueness"],
  abilityNotes: [
    "Select 3 cards in your graveyard and shuffle them into your Castle.",
    "Choose to draw zero, one or two cards.",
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
          amount: 3,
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
          minCount: 3,
          maxCount: 3,
        },
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "skip", operations: [{ kind: "draw", amount: 0, fromZones: "castle" }] },
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: "castle" }] },
            { label: "draw-2", operations: [{ kind: "draw", amount: 2, fromZones: "castle" }] },
          ],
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
