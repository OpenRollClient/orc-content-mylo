import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "180",
  name: {
    en: "Escribano",
    es: "Escribano",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Escribano esté en juego, cada vez que juegues un Aliado de raza Sacerdote puedes robar una carta.",
  flavorText:
    "Mi misión es sagrada, será gracias a mí que la historia de nuestras vidas será contada.",
  behavior: [
    {
      trigger: "own-play",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
      triggerFilter: {
        kindFlags: ["Ally"],
        lineage: "priest",
      },
    },
  ],
  source: {
    recordId: 1928,
    torSlug: "escribano",
    catalogueName: "escribano",
  },
} satisfies IMyloCardEntry;
