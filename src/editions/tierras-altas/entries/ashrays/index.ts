import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "326",
  name: {
    en: "Ashrays",
    es: "Ashrays",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 1,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para que Ashrays pueda ser declarado Atacante, debes botar 2 cartas de tu Mazo Castillo.",
  flavorText:
    "Seres antiguos y hermosos viven bajo las aguas, sus cantos seran oidos por unos pocos elegidos.",
  rules: {
    attackCosts: [
      {
        kind: "mill-self",
        amount: 2,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9183,
    torSlug: "ashrays",
    catalogueName: "ashrays",
  },
} satisfies IMyloCardEntry;
