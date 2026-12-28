import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Lady Rachel",
    es: "Lady Rachel",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "destroy"],
  abilityNotes: [
    "Once per vigil, destroy a Weapon you control to destroy an opposing non-Gold card in play costing two or less.",
  ],
  abilityTextEs:
    "Puedes desterrar a Lady Rachel para destruir un Dragón oponente.",
  flavorText:
    "Una mujer con una venganza, una belleza con una sola misión, acabar con el dragón que destruyó sus sueños.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["InPlay"],
            kindFlags: ["Weapon"],
          },
          select: 1,
          asCost: 1,
        },
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
            maxCost: 2,
          },
          select: 1,
          requireDestroyed: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1352,
    torSlug: "lady-rachel",
    catalogueName: "lady rachel",
    unityArtworkId: 476,
  },
} satisfies IMyloCardEntry;
