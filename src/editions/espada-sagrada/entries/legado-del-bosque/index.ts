import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "131",
  name: {
    en: "Forest's Legacy",
    es: "Legado del Bosque",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "draw"],
  abilityNotes: [
    "Each player shuffles 2 cards from their graveyard into their Castle and then draws 1.",
  ],
  abilityTextEs:
    "Cada jugador baraja 2 cartas de su cementerio con su mazo castillo y luego roba 1 carta.",
  flavorText: "Hasta el hombre más civilizado guarda un animal dentro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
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
          kind: "move-card",
          amount: 2,
          target: {
            side: "opposing",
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
        },
        {
          kind: "draw",
          amount: 1,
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
    recordId: 1407,
    torSlug: "legado-del-bosque",
    catalogueName: "legado del bosque",
    unityArtworkId: 531,
  },
} satisfies IMyloCardEntry;
