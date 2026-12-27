import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Platon",
    es: "Platon",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Platón sea destruido, puedes ponerlo en tu mano.",
  flavorText:
    "La realidad no es más que la proyección de una sombra en la pared de una caverna.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1602,
    torSlug: "platon",
    catalogueName: "platon",
  },
} satisfies IMyloCardEntry;
