import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Carro Celta",
    es: "Carro Celta",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Carro Celta gana 4 a la fuerza. Si el portador de Carro Celta ataca, destiérralo en la Fase Final. Carta única.",
  flavorText:
    "El mismo César reconoció la efectividad de esta poderosa arma, versátil y veloz.",
  rules: {
    forceModifiers: [
      {
        amount: 4,
        condition: "bearer",
        lineage: "none",
      },
    ],
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            bearerOnly: 1,
          },
        },
      ],
      condition: {
        kind: "bearer-attacked",
      },
    },
  ],
  source: {
    recordId: 8920,
    torSlug: "carro_celta",
    catalogueName: "carro celta",
  },
} satisfies IMyloCardEntry;
