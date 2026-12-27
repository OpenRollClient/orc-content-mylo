import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Cimitarra",
    es: "Cimitarra",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador de Cimitarra gana + 2 a la fuerza cuando ataca.",
  flavorText:
    "El arma de los moros, llena de honor y fuerza, brilla bajo el eterno sol de Tierra Santa.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 8786,
    torSlug: "cimitarra",
    catalogueName: "cimitarra",
  },
} satisfies IMyloCardEntry;
