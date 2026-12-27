import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Cradle of Worms",
    es: "Cuna de Gusanos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "Respond to your Ally's destruction by shuffling cards from your graveyard into your Castle equal to that Ally's Force.",
  ],
  abilityTextEs:
    "En respuesta a que uno de tus aliados sea destruido, baraja de tu cementerio a tu mazo castillo tantas cartas como fuerza tenga ese aliado.",
  flavorText: "Los Gusanos de Buenorr devoran a los caídos en batalla.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          dynamicAmount: "destroyed-force",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
          },
          fromZones: "graveyard",
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 1397,
    torSlug: "cuna-de-gusanos",
    catalogueName: "cuna de gusanos",
    unityArtworkId: 521,
  },
} satisfies IMyloCardEntry;
