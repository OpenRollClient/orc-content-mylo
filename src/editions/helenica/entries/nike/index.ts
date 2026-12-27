import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Nike",
    es: "Nike",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Nike para que tu oponente bote 2 cartas de su Mazo Castillo.",
  flavorText:
    "La alada diosa de la victoria levanta el vuelo, mientras los mortales esperamos la batalla.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1684,
    torSlug: "nike",
    catalogueName: "nike",
  },
} satisfies IMyloCardEntry;
