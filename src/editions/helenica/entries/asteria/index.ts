import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Asteria",
    es: "Asteria",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Asteria entra en juego, puedes buscar un Aliado de raza Titán en tu Cementerio y ponerlo en tu mano.",
  flavorText:
    "Cada minuto vivido es un trozo de eternidad a la intemperie de los días, sumando nostalgias de todo lo soñado sin tiempo ni medida.",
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
            lineage: "titan",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1615,
    torSlug: "asteria",
    catalogueName: "asteria",
  },
} satisfies IMyloCardEntry;
