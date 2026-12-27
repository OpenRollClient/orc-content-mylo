import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Shebaka",
    es: "Shebaka",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Shebaka tiene fuerza igual al número de cartas en tu Mano.",
  flavorText:
    "Gran constructor, tomó lo que quedaba de las antiguas dinastías para hacer un reino de gloriosa arquitectura.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-zone-card",
        amount: 1,
        lineage: "none",
        zones: ["Hand"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1848,
    torSlug: "shebaka",
    catalogueName: "shebaka",
  },
} satisfies IMyloCardEntry;
