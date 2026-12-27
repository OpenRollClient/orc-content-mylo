import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Capas Rojas",
    es: "Capas Rojas",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Capas Rojas hace daño al Mazo Castillo oponente, puedes robar una carta.",
  flavorText:
    "Criaturas sanguinarias y rapaces, son dueñas de la noche escocesa.",
  behavior: [
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8947,
    torSlug: "capas_rojas",
    catalogueName: "capas rojas",
  },
} satisfies IMyloCardEntry;
