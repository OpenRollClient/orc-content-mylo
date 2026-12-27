import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Wepwawet",
    es: "Wepwawet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tienes en juego dos o mas Aliados de raza Eterno, puedes barajar a Wepwawer para buscar un Aliado en tu Cementerio y ponerlo en tu Mano.",
  flavorText:
    "Es feroz y solitario, maldito seas si interrumpes su sagrada misión, maldito serás si pruebas el sabor de sus garras.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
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
      activationCosts: [
        {
          kind: "shuffle-self-into-castle",
          amount: 1,
        },
      ],
      condition: {
        kind: "min-own-lineage-in-play",
        count: 2,
        lineage: "eternal",
      },
    },
  ],
  source: {
    recordId: 1895,
    torSlug: "wepwawet",
    catalogueName: "wepwawet",
  },
} satisfies IMyloCardEntry;
