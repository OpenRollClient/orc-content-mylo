import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "203",
  name: {
    en: "El Gran Vuelo",
    es: "El Gran Vuelo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, juega El Gran Vuelo para que éste sea barajado.",
  flavorText:
    "Seré uno con el hermano viento, veré más allá del horizontey seré libre del opresor.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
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
    recordId: 9060,
    torSlug: "el_gran_vuelo",
    catalogueName: "el gran vuelo",
  },
} satisfies IMyloCardEntry;
