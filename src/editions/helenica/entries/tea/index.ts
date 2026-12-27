import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Tea",
    es: "Tea",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 2 de oro para que un Aliado oponente tenga fuerza 0 hasta el final del turno y no pueda recibir modificadores de fuerza.",
  flavorText:
    "La madre de las musas despierta los sueños de los pobres mortales y el deseo de los grandes dioses.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1552,
    torSlug: "tea",
    catalogueName: "tea",
  },
} satisfies IMyloCardEntry;
