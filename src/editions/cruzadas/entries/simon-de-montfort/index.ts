import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Simon de Montfort",
    es: "Simon de Montfort",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu fase de vigilia, genera 2 oros para pagar el coste de un Tótem.",
  flavorText:
    "Sus palabras son de acero, su corazón es boca sólida y en su mente no existe la posibilidad de ser derrotado.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          goldMode: "virtual-pool",
          restrictedKindFlags: ["Totem"],
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8750,
    torSlug: "simon_de_montfort",
    catalogueName: "simon de montfort",
  },
} satisfies IMyloCardEntry;
