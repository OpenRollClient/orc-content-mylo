import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Aibric",
    es: "Aibric",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea desterrado, destruye a Aibric para salvarlo.",
  flavorText:
    "En su corazón vivirán miles de mágicos mundos, será su esperanza la que salve a los inmortales.",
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
          kind: "sacrifice-self",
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
    recordId: 8969,
    torSlug: "aibric",
    catalogueName: "aibric",
  },
} satisfies IMyloCardEntry;
