import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Men-An-Tol",
    es: "Men-An-Tol",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido puedes pagar su coste para salvarlo.",
  flavorText:
    "Nuestra vida no será olvidada, nuestra fe ha de iluminar los cielos del futuro.",
  behavior: [
    {
      trigger: "response-play",
      unlimitedUses: 1,
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          preventKind: "destruction",
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      activationCosts: [
        {
          kind: "pay-target-cost",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 8998,
    torSlug: "men_-_an_-_tol",
    catalogueName: "men-an-tol",
  },
} satisfies IMyloCardEntry;
