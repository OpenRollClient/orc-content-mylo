import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "134",
  name: {
    en: "Espada Gala",
    es: "Espada Gala",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Espada Gala gana 2 a la fuerza. Paga 2 de Oro para que su portador gane 1 a la fuerza.",
  flavorText:
    "César mandó a sus artesanos a descubrir su secreto: cinco años tardaron en darle forma.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 1,
        },
      ],
      usesPerTurn: 50,
    },
  ],
  source: {
    recordId: 8991,
    torSlug: "espada_gala",
    catalogueName: "espada gala",
  },
} satisfies IMyloCardEntry;
