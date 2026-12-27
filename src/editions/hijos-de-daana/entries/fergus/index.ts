import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Fergus",
    es: "Fergus",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia y una vez por turno, destruye el Aliado oponente de mayor fuerza.",
  flavorText: "Rey del Ulster, suya fue una vida de combates y glorias.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["HighestForce"],
          },
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 8889,
    torSlug: "fergus",
    catalogueName: "fergus",
  },
} satisfies IMyloCardEntry;
