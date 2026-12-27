import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Conjurer's Totem",
    es: "Tótem del Conjurador",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 6,
  force: null,
  printedKeywords: ["Errante"],
  abilityFamilies: ["uniqueness", "mill"],
  abilityNotes: [
    "Limit the controller to one copy in the support line.",
    "Whenever you play an Ally, mill the opponent's Castle by that Ally's Force.",
  ],
  abilityTextEs:
    "Sólo puedes tener un Tótem del Conjurador en tu línea de apoyo. Cada vez que bajes un Aliado, tu oponente bota de su mazo castillo tantas cartas como fuerza tenga el Aliado.",
  flavorText:
    "Su poder aumentará el tuyo si realmente has dejado que la magia penetre tu alma.",
  rules: {
    flags: ["Errante"],
  },
  behavior: [
    {
      trigger: "own-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "target-force",
        },
      ],
      triggerFilter: {
        kindFlags: ["Ally"],
      },
    },
  ],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1415,
    torSlug: "totem-del-conjurador",
    catalogueName: "totem del conjurador",
    unityArtworkId: 539,
  },
} satisfies IMyloCardEntry;
