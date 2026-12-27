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
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Caronte esté en juego, tu oponente debe pagar 1 oro en su Fase de Vigilia.",
  flavorText:
    "El botero de Estigia, cobrará su cuota por el derecho a llegar al más allá.",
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
  ],
  source: {
    recordId: 1598,
    torSlug: "caronte",
    catalogueName: "caronte",
  },
} satisfies IMyloCardEntry;
