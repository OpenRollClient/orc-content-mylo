import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "325",
  name: {
    en: "Spunky",
    es: "Spunky",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Spunky esté en juego, puedes barajar 2 cartas de tu mano en tu Mazo Castillo para robar 1 carta.",
  flavorText:
    "Si crees que has visto cosas feas, es que no conoces a estos hijos del viento.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
          },
          fromZones: ["Hand"],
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
      ],
      usesPerTurn: 1,
      condition: {
        kind: "min-zone-count",
        count: 2,
        zones: ["Hand"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9182,
    torSlug: "spunky",
    catalogueName: "spunky",
  },
} satisfies IMyloCardEntry;
