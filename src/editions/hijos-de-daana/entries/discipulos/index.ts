import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Discipulos",
    es: "Discipulos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye uno de tus Aliados para generar tantos Oros como fuerza tenga.",
  flavorText:
    "Myrdrin y Org vieron el rostro de su maestro, su temor fue reemplazado por la emoción.",
  behavior: [
    {
      trigger: "enter",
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
          },
        },
        {
          kind: "generate-gold",
          amount: 0,
          goldMode: "virtual-pool",
          dynamicAmount: "destroyed-force",
        },
      ],
    },
  ],
  source: {
    recordId: 8974,
    torSlug: "discipulos",
    catalogueName: "discipulos",
  },
} satisfies IMyloCardEntry;
