import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Panteon",
    es: "Panteon",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tengas Panteón en juego, si tienes uno o más Aliados de Raza Olímpico en juego, tus Aliados ganan 2 a la fuerza.",
  flavorText: "Honrar a los dioses es nuestra manera de sentirnos un pueblo.",
  rules: {
    forceModifiers: [
      {
        condition: "all-own-allies",
        amount: 2,
        lineage: "none",
        conditionGate: {
          kind: "min-own-lineage-in-play",
          count: 1,
          lineage: "olympian",
        },
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8836,
    torSlug: "panteon",
    catalogueName: "panteon",
  },
} satisfies IMyloCardEntry;
