import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Ellyllon",
    es: "Ellyllon",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [
    "Mill 2 from the opponent's Castle each time Ellyllon enters or leaves play.",
  ],
  abilityTextEs:
    "Cada vez que Ellyllon entre o salga del juego, tu oponente bota 2 cartas.",
  flavorText:
    "Él sabe muy bien que el cielo trae una larga tormenta y que las sombras treparán por las paredes de su castillo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1316,
    torSlug: "ellyllon",
    catalogueName: "ellyllon",
    unityArtworkId: 440,
  },
} satisfies IMyloCardEntry;
