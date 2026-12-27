import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Destruir Mercado",
    es: "Destruir Mercado",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tu oponente no puede usar sus cartas de Oro durante su siguiente Fase de Vigilia.",
  flavorText:
    "Los Sirios controlan el área de Canaan. Debemos destrozar su lujuria comercial, si se hacen ricos, se hacen peligrosos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            preventReserve: 1,
          },
          duration: "until-next-turn",
          nextTurnOnly: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1878,
    torSlug: "destruir-mercado",
    catalogueName: "destruir mercado",
  },
} satisfies IMyloCardEntry;
