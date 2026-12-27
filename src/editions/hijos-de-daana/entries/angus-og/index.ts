import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Angus Og",
    es: "Angus Og",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 1,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, puedes destruir a Angus Og para salvarlo.",
  flavorText:
    "El siempre joven, suya es la risa y las canciones, aunque ama el engaño y las jugarretas.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 8863,
    torSlug: "angus_og",
    catalogueName: "angus og",
  },
} satisfies IMyloCardEntry;
