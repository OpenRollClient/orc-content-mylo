import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Cethilion",
    es: "Cethilion",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 3 de Oro para ver la Mano de tu oponente.",
  flavorText: "¿Qué extrañas y oscuras profecías libera la bruja?.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
          },
          fromZones: ["Hand"],
        },
      ],
      usesPerTurn: 50,
    },
  ],
  source: {
    recordId: 8884,
    torSlug: "cethilion",
    catalogueName: "cethilion",
  },
} satisfies IMyloCardEntry;
