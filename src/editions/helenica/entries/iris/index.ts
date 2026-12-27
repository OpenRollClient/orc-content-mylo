import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "119",
  name: {
    en: "Iris",
    es: "Iris",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tienes en juego un Aliado de raza Olímpico, puedes robar 2 cartas.",
  flavorText:
    "Delicada hada de los bosques, mensajera de los dioses, señora de las pequeñas cosas, para ti es esta canción.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      optional: 1,
      condition: {
        kind: "min-own-lineage-in-play",
        count: 1,
        lineage: "olympian",
      },
    },
  ],
  source: {
    recordId: 1631,
    torSlug: "iris",
    catalogueName: "iris",
  },
} satisfies IMyloCardEntry;
