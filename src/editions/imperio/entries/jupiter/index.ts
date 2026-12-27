import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Jupiter",
    es: "Jupiter",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Júpiter entra en juego, puedes buscar hasta 2 Aliados de Raza Olímpico en tu Mazo Castillo y ponerlos en tu mano.",
  flavorText:
    "Recto y severo, el padre de los dioses nunca vacilará en su sagrada misión.",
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
            lineage: "olympian",
            flags: [],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 2,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8797,
    torSlug: "jupiter",
    catalogueName: "jupiter",
  },
} satisfies IMyloCardEntry;
