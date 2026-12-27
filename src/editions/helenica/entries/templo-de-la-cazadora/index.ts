import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "145",
  name: {
    en: "Templo de la Cazadora",
    es: "Templo de la Cazadora",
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
    "Mientras Templo de la Cazadora esté en juego, todos tus Aliados ganan 1 a la fuerza.",
  flavorText:
    "Honramos a las virtudes de la gran cazadora, ama del vigor y la juventud.",
  rules: {
    forceModifiers: [
      {
        condition: "all-own-allies",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1657,
    torSlug: "templo-de-la-cazadora",
    catalogueName: "templo de la cazadora",
  },
} satisfies IMyloCardEntry;
