import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "300",
  name: {
    en: "Myghin",
    es: "Myghin",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea desterrado, puedes desterrar a Myghin para salvarlo.",
  flavorText:
    "La piedad de sus ojos cura mi pobre corazón enfermo, sus manos salvan a este miserable guerrero.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "banish",
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["banish"],
    },
  ],
  source: {
    recordId: 9157,
    torSlug: "myghin",
    catalogueName: "myghin",
  },
} satisfies IMyloCardEntry;
