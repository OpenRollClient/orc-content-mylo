import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Gigante de la Niebla",
    es: "Gigante de la Niebla",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 6,
  force: 8,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Gigante de la Niebla no puede ser agrupado. En tu Fase de Agrupación, puedes pagar 4 Oros para agruparlo.",
  flavorText: "Viven en el lejano norte, con sus hermanos germanos.",
  rules: {
    protectionFlags: ["CannotRegroup"],
  },
  behavior: [
    {
      trigger: "regroup",
      goldCost: 4,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8810,
    torSlug: "gigante_de_la_niebla",
    catalogueName: "gigante de la niebla",
  },
} satisfies IMyloCardEntry;
