import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Basoon",
    es: "Basoon",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [
    "While Basoon is in play, mill 1 from the opposing Castle every time you play a Dragon.",
  ],
  abilityTextEs:
    "Mientras Basoon esté en juego, cada vez que bajes un Dragón, tu oponente bota 1 carta.",
  flavorText:
    "Suya es la lengua de los mentirosos, cuidado con sus engaños o terminarás siendo su alimento.",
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
        kindFlags: ["Ally"],
        lineage: "dragon",
      },
    },
  ],
  source: {
    recordId: 1303,
    torSlug: "basoon",
    catalogueName: "basoon",
    unityArtworkId: 427,
  },
} satisfies IMyloCardEntry;
