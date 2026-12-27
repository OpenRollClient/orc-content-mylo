import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Sacerdotisa",
    es: "Sacerdotisa",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Sacerdotisa esté en juego, el coste de Hera se reduce en 1.",
  flavorText:
    "Fiel sirviente de los designios de Hera, su pasión y fuerza son para su ama.",
  behavior: [],
  rules: {
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "none",
        amount: -1,
        cardNameKey: "hera",
      },
    ],
  },
  source: {
    recordId: 1666,
    torSlug: "sacerdotisa",
    catalogueName: "sacerdotisa",
  },
} satisfies IMyloCardEntry;
