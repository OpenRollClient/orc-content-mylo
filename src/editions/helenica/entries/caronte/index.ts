import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Caronte",
    es: "Caronte",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "draw"],
  abilityNotes: [
    "Leyendas PB 4.0. The opponent spends one Gold as their Vigil begins. You may draw when this Ally leaves play.",
  ],
  abilityTextEs:
    "Mientras Caronte esté en juego, tu oponente debe pagar 1 oro en su Fase de Vigilia.",
  flavorText: "El botero de Estigia, cobrará su cuota por el derecho a llegar al más allá.",
  behavior: [
    {
      trigger: "opponent-vigil-start",
      goldCost: 0,
      operations: [
        {
          kind: "pay-gold",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      optional: 1,
      operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }],
    },
  ],
  source: {
    recordId: 1598,
    torSlug: "caronte",
    catalogueName: "caronte",
  },
} satisfies IMyloCardEntry;
