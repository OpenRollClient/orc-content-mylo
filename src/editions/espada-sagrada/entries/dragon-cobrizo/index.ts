import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Copper Dragon",
    es: "Dragón Cobrizo",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [
    "In your vigil, generate 2 Gold restricted to playing Dragons.",
  ],
  abilityTextEs: "En tu fase de vigilia, genera 2 oros para bajar Dragones.",
  flavorText:
    "Escondido en su viejo castillo, un viejo dragón contempla las estrellas, donde están sus antepasados.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          duration: "turn",
          goldMode: "virtual-pool",
          restrictedKindFlags: ["Ally"],
          restrictedLineage: "dragon",
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1299,
    torSlug: "dragon-cobrizo",
    catalogueName: "dragon cobrizo",
    unityArtworkId: 423,
  },
} satisfies IMyloCardEntry;
