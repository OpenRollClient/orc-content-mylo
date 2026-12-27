import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Cronos",
    es: "Cronos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 4 de oro para destruir un Aliado oponente. En respuesta a finalizar tu turno, puedes agrupar tus cartas. Carta única.",
  flavorText:
    "El tiempo devora a sus hijos, ni los dioses se salvan de sus fauces.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 4,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Paid", "Attack"],
            kindFlags: ["Any"],
          },
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1544,
    torSlug: "cronos",
    catalogueName: "cronos",
  },
} satisfies IMyloCardEntry;
