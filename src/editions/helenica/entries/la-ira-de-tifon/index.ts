import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "La Ira de Tifon",
    es: "La Ira de Tifon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Ambos jugadores se descartan de toda su mano, y luego roban 4 cartas.",
  flavorText:
    "Los vientos rugen, la tormenta se ha desatado, que los dioses se apiaden de nuestras almas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 50,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
        {
          kind: "discard-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
        },
        {
          kind: "draw",
          amount: 4,
          fromZones: "castle",
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "draw",
          amount: 4,
          fromZones: "castle",
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1563,
    torSlug: "la-ira-de-tifon",
    catalogueName: "la ira de tifon",
  },
} satisfies IMyloCardEntry;
