import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "361",
  name: {
    en: "Martillo Pesado",
    es: "Martillo Pesado",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de martillo pesado solo puede ser Agrupado si pagas 3 Oros.",
  flavorText:
    "El arma de un campeon debe ser usada con sabiduria hermano, no olvides tu mision.",
  rules: {
    bearer: {
      regroupGold: 3,
    },
  },
  behavior: [
    {
      trigger: "regroup",
      goldCost: 3,
      operations: [
        {
          kind: "regroup-card",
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
      optional: 1,
      condition: {
        kind: "bearer-matches",
        zones: ["Attack"],
      },
    },
  ],
  source: {
    recordId: 9218,
    torSlug: "martillo_pesado",
    catalogueName: "martillo pesado",
  },
} satisfies IMyloCardEntry;
