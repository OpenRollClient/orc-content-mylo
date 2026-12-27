import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "156",
  name: {
    en: "Felipo",
    es: "Felipo",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 3 de oro para que Felipo gane 2 a la fuerza hasta el final del turno.",
  flavorText:
    "El rey de Macedonia contempla a su joven hijo, el y solo él podrá cumplir sus sueños imperiales.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1668,
    torSlug: "felipo",
    catalogueName: "felipo",
  },
} satisfies IMyloCardEntry;
