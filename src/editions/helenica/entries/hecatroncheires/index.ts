import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Hecatroncheires",
    es: "Hecatroncheires",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Hecatroncheires sea destruido, destruye un Aliado de raza Titán oponente.",
  flavorText:
    "Los gigantes que ayudaron a capturar a sus hermanos, los Titanes, cobrándose venganza por sus años de encarcelamiento.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "titan",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1621,
    torSlug: "hecatroncheires",
    catalogueName: "hecatroncheires",
  },
} satisfies IMyloCardEntry;
