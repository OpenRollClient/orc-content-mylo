import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Cian",
    es: "Cian",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, puedes destruir a Cian para salvarlo.",
  flavorText:
    "Un campeón noble buscará la felicidad de su pueblo, aunque esto le lleve al abismo más profundo.",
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
    recordId: 8934,
    torSlug: "cian",
    catalogueName: "cian",
  },
} satisfies IMyloCardEntry;
