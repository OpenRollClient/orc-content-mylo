import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "183",
  name: {
    en: "Ovate",
    es: "Ovate",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Ovate entra en juego, puedes buscar un Talismán de coste 3 del Mazo Castillo y ponerlo en tu Mano.",
  flavorText:
    "Los hechiceros preparan sus conjuros contra un poderoso enemigo.",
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
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Talisman"],
            maxCost: 3,
            minCost: 3,
          },
          fromZones: ["Castle"],
          toZone: "hand",
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9040,
    torSlug: "ovate",
    catalogueName: "ovate",
  },
} satisfies IMyloCardEntry;
