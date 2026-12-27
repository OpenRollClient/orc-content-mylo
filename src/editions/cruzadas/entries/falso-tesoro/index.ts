import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Falso Tesoro",
    es: "Falso Tesoro",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Anula un Talismán oponente que genere oros.",
  flavorText:
    "El engaño para los invasores, sólo baratijas y una muerte segura.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Talisman"],
      },
      responseOperations: ["generate-gold"],
    },
  ],
  source: {
    recordId: 8772,
    torSlug: "falso_tesoro",
    catalogueName: "falso tesoro",
  },
} satisfies IMyloCardEntry;
