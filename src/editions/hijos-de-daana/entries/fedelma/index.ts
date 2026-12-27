import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "178",
  name: {
    en: "Fedelma",
    es: "Fedelma",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Fedelman es destruido, puedes ver la primera carta del Mazo Castillo oponente.",
  flavorText:
    "¿Qué ves en el futuro? ¿Ves nuestra grandeza? ¿Será que vez nuestra caída?",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
          },
          fromZones: ["Castle"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9035,
    torSlug: "fedelma",
    catalogueName: "fedelma",
  },
} satisfies IMyloCardEntry;
