import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Sir Bors",
    es: "Sir Boores",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Your Knights gain 2 Force while Boores remains in play."],
  abilityTextEs:
    "Tus Caballeros ganan + 2 a la fuerza, mientras Sir Boores esté en juego.",
  flavorText:
    "El noble caballero combate por un solo objetivo: el futuro de su pueblo.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 2,
        lineage: "knight",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1287,
    torSlug: "sir-boores",
    catalogueName: "sir boores",
    unityArtworkId: 411,
  },
} satisfies IMyloCardEntry;
