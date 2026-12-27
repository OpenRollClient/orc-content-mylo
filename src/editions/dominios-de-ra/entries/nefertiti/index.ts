import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Nefertiti",
    es: "Nefertiti",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Nefertiti salga de juego, tu oponente debe botar 4 cartas de su Mazo Castillo.",
  flavorText:
    "Tu tristeza será la misma que la de las estrellas al ver morir un milagro. Reina mía, no serás olvidada.",
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
    },
  ],
  source: {
    recordId: 1766,
    torSlug: "nefertiti",
    catalogueName: "nefertiti",
  },
} satisfies IMyloCardEntry;
