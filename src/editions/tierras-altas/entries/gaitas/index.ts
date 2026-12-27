import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "279",
  name: {
    en: "Gaitas",
    es: "Gaitas",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "En la Fase Final puedes agrupar este Oro",
  flavorText:
    "Tu música llama a mi alma, sé donde pertenezco, sé donde debo volver.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 9136,
    torSlug: "gaitas",
    catalogueName: "gaitas",
  },
} satisfies IMyloCardEntry;
