import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "150",
  name: {
    en: "Benefactora",
    es: "Benefactora",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En la Fase de Vigilia puedes destruir a Benefactora para generar 1 Oro virtual para jugar un Aliado de raza Desafiante.",
  flavorText:
    "Tú nos das el agua de la vida, las canciones que cantamos y el licor que bebemos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          goldMode: "virtual-pool",
          restrictedKindFlags: ["Ally"],
          restrictedLineage: "challenger",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9007,
    torSlug: "benefactora",
    catalogueName: "benefactora",
  },
} satisfies IMyloCardEntry;
