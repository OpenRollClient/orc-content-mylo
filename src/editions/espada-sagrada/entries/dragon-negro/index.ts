import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Black Dragon",
    es: "Dragón Negro",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["While Black Dragon is in play, all Knights lose 1 Force."],
  abilityTextEs:
    "Todos los Caballeros ganan - 1 a la fuerza, mientras Dragón Negro esté en juego.",
  flavorText:
    "Una vez fue el guardián de un terrible secreto, pero ahora utiliza su aliento ácido para acabar a sus enemigos mortales, los caballeros de Arturo.",
  rules: {
    forceModifiers: [
      {
        condition: "all-lineage",
        amount: -1,
        lineage: "knight",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1368,
    torSlug: "dragon-negro",
    catalogueName: "dragon negro",
    unityArtworkId: 492,
  },
} satisfies IMyloCardEntry;
