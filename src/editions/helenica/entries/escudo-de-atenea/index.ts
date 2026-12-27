import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Escudo de Atenea",
    es: "Escudo de Atenea",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Escudo de Atenea es afectado por una habilidad oponente, puedes redirigir esa habilidad a una carta oponente en juego.",
  flavorText:
    "En él se reflejó medusa y quedó congelada con su propio poder. Uno de los mejores trabajos hechos por el armero Hefestos.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "redirect-ability",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
          },
        },
      ],
      triggerFilter: {
        side: "opposing",
      },
      responseTriggers: ["card-play", "ability-activation"],
      responseAffectsBearer: 1,
    },
  ],
  source: {
    recordId: 1575,
    torSlug: "escudo-de-atenea",
    catalogueName: "escudo de atenea",
  },
} satisfies IMyloCardEntry;
