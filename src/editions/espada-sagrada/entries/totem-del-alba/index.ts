import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "213",
  name: {
    en: "Totem of Dawn",
    es: "Tótem del Alba",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [
    "While this Totem remains in play, mill 1 from the opposing Castle each time you play a Totem.",
  ],
  abilityTextEs:
    "Mientras Tótem del Alba esté en juego, cada vez que bajes un Tótem, tu oponente debe botar 1 carta.",
  flavorText: "Cada vez que sale el sol, un nuevo mundo es inventado.",
  behavior: [
    {
      trigger: "own-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      triggerFilter: {
        kindFlags: ["Totem"],
      },
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1489,
    torSlug: "totem-del-alba",
    catalogueName: "totem del alba",
    unityArtworkId: 613,
  },
} satisfies IMyloCardEntry;
