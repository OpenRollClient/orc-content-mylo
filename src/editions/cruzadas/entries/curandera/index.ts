import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Curandera",
    es: "Curandera",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Curandera esté en juego, tus cartas reducen en 1 su coste.",
  flavorText: "Suaves manos salvarán a quienes caen bajo las espadas enemigas.",
  rules: {
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Any"],
        lineage: "none",
        amount: -1,
        minCost: 0,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8784,
    torSlug: "curandera",
    catalogueName: "curandera",
  },
} satisfies IMyloCardEntry;
