import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Pais sin Luz",
    es: "Pais sin Luz",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Sombra sea destruido o desterrado, puedes robar tantas cartas como coste tenga el Aliado.",
  flavorText: "El país de las sombras eternas, el hogar de mil demonios.",
  behavior: [
    {
      trigger: "other-destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
          dynamicAmount: "target-cost",
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "shadow",
      },
    },
    {
      trigger: "other-banished",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
          dynamicAmount: "target-cost",
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "shadow",
      },
    },
  ],
  source: {
    recordId: 8928,
    torSlug: "pais_sin_luz",
    catalogueName: "pais sin luz",
  },
} satisfies IMyloCardEntry;
