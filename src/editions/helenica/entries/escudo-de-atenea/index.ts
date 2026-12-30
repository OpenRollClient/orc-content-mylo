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
  abilityFamilies: ["weapon-attachment", "modify-force", "cancel-or-suppress", "resource-cost"],
  abilityNotes: [],
  abilityTextEs:
    "Si el portador de Escudo de Atenea es afectado por una habilidad oponente, puedes redirigir esa habilidad a una carta oponente en juego.",
  flavorText:
    "En él se reflejó medusa y quedó congelada con su propio poder. Uno de los mejores trabajos hechos por el armero Hefestos.",
  rules: { forceModifiers: [{ condition: "bearer", amount: 2, lineage: "none" }] },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseFrom: "attached",
      responseTriggered: 1,
      responseTriggers: ["card-play", "ability-activation"],
      triggerFilter: { side: "opposing", kindFlags: ["AnyNonGold"] },
      activationCosts: [{ kind: "shuffle-self-into-castle", amount: 1 }],
      operations: [{ kind: "cancel-ability-or-attack", amount: 1 }],
    },
  ],
  source: {
    recordId: 1575,
    torSlug: "escudo-de-atenea",
    catalogueName: "escudo de atenea",
  },
} satisfies IMyloCardEntry;
