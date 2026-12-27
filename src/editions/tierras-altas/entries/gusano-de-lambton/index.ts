import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "289",
  name: {
    en: "Gusano de Lambton",
    es: "Gusano de Lambton",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Gusano de Lambton entra en juego, gana Permanentemente 1 a la fuerza por cada Aliado en tu Zona de Destierro.",
  flavorText:
    "En las colinas un monstruo espera a quienes carecen de fe, a los traidores y a los asesinos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 0,
          duration: "permanent",
          dynamicAmount: "own-zone-card-count",
          dynamicZones: ["Banished"],
          dynamicKindFlags: ["Ally"],
        },
      ],
    },
  ],
  source: {
    recordId: 9146,
    torSlug: "gusano_de_lambton",
    catalogueName: "gusano de lambton",
  },
} satisfies IMyloCardEntry;
