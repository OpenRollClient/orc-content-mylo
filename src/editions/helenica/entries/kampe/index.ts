import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Kampe",
    es: "Kampe",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Cronos sea destruido, puedes desterrar este Aliado para salvarlo.",
  flavorText:
    "El monstruoso guardián de Cronos ha sido desterrado a la tierra de los titanes.",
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
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      triggerFilter: {
        cardNameKey: "cronos",
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1546,
    torSlug: "kampe",
    catalogueName: "kampe",
  },
} satisfies IMyloCardEntry;
