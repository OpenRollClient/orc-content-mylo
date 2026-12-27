import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Each Uisge",
    es: "Each Usige",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "move-or-reorder"],
  abilityNotes: [
    "In your vigil, once per turn optionally pay a card's Gold cost to shuffle that card from your graveyard into your Castle.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar el Coste de Oro de una carta en tu Cementerio para barajarla en tu Mazo Castillo.",
  flavorText:
    "Corcel de agua, guía de los muertos al otro mundo, señor del submundo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "pay-target-cost",
          amount: 0,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1315,
    torSlug: "each-usige",
    catalogueName: "each usige",
    unityArtworkId: 439,
  },
} satisfies IMyloCardEntry;
