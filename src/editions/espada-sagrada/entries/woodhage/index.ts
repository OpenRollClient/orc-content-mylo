import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "065",
  name: {
    en: "Woodhenge",
    es: "Woodhenge",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost"],
  abilityNotes: [
    "While Woodhage is in play, increase the cost to play a Totem by 1 Gold.",
  ],
  abilityTextEs: "Mientras Woodhage esté en juego, bajar Tótem cuesta + 1 oro.",
  flavorText:
    "Si la luna es tu señora, tu alma será libre como las olas de un océano infinito.",
  rules: {
    costModifiers: [
      {
        side: "any",
        kindFlags: ["Totem"],
        lineage: "none",
        amount: 1,
      },
    ],
  },
  behavior: [],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1341,
    torSlug: "woodhage",
    catalogueName: "woodhage",
    unityArtworkId: 465,
  },
} satisfies IMyloCardEntry;
