import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "136",
  name: {
    en: "Alchemical Totem",
    es: "Tótem Alquímico",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "generate-resource"],
  abilityNotes: [
    "During your vigil, once per turn optionally destroy your own Ally to generate Gold equal to its Force.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y sólo una vez por turno, puedes destruir a uno de tus Aliados para generar tanto oro como fuerza tenga ese Aliado.",
  flavorText:
    "Pude transformar al pobre en rico, al plomo en oro, y al malvado en un ángel.",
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
          },
        },
        {
          kind: "generate-gold",
          amount: 0,
          duration: "turn",
          goldMode: "virtual-pool",
          dynamicAmount: "destroyed-force",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1412,
    torSlug: "totem-alquimico",
    catalogueName: "totem alquimico",
    unityArtworkId: 536,
  },
} satisfies IMyloCardEntry;
