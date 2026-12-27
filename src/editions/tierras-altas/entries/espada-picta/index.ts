import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "360",
  name: {
    en: "Espada Picta",
    es: "Espada Picta",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Espada Picta gana 3 a la fuerza. Si es declarada atacante, debe ser desterrado en la Fase Final.",
  rules: {
    forceModifiers: [
      {
        amount: 3,
        condition: "bearer",
        lineage: "none",
      },
    ],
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
    recordId: 9217,
    torSlug: "espada_picta",
    catalogueName: "espada picta",
  },
} satisfies IMyloCardEntry;
