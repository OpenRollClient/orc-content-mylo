import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "144",
  name: {
    en: "Alejandria",
    es: "Alejandria",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 de oro para subir un Aliado oponente a la mano.",
  flavorText:
    "La joya del Nilo, una ciudad perfecta, construida por los mejores arquitectos del mundo helénico.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "hand",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1656,
    torSlug: "alejandria",
    catalogueName: "alejandria",
  },
} satisfies IMyloCardEntry;
