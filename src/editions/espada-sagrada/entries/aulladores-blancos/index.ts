import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "White Howlers",
    es: "Aulladores Blancos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "Respond to destruction of one of your cards by destroying an opposing card of the same kind.",
  ],
  abilityTextEs:
    "En respuesta a que una de tus cartas sea destruida, destruye una carta oponente del mismo tipo.",
  flavorText:
    "Debes temer a ese aullido, debes huir lo más rápido posible. No son lobos, ni siquiera son bestias, son seres antiguos como el océano y oscuro como la noche.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            equalPendingKind: 1,
          },
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1330,
    torSlug: "aulladores-blancos",
    catalogueName: "aulladores blancos",
    unityArtworkId: 454,
  },
} satisfies IMyloCardEntry;
