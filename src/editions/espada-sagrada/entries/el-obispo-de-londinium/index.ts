import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Bishop of Londinium",
    es: "El Obispo de Londinium",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: ["On entry, mill 3 from the opponent's Castle."],
  abilityTextEs:
    "Cuando El Obispo De Londinium entra en juego, tu oponente bota 3 cartas.",
  flavorText: "Un hombre de Dios que no teme mirarle el rostro al Diablo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1286,
    torSlug: "el-obispo-de-londinium",
    catalogueName: "el obispo de londinium",
    unityArtworkId: 410,
  },
} satisfies IMyloCardEntry;
