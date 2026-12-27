import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "033",
  name: {
    en: "Escudo Romano",
    es: "Escudo Romano",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Escudo Romano es destruido, genera tantos Oros como fuerza tenga.",
  flavorText: "La vida de un soldado de Roma vale su precio en oro.",
  behavior: [
    {
      trigger: "bearer-destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          dynamicAmount: "destroyed-force",
        },
      ],
    },
  ],
  source: {
    recordId: 8826,
    torSlug: "escudo_romano",
    catalogueName: "escudo romano",
  },
} satisfies IMyloCardEntry;
