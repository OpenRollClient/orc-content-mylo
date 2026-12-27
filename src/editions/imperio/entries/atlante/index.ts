import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Atlante",
    es: "Atlante",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Atlante entra en juego, tu oponente debe botar una carta.",
  flavorText: "¿Será verdad que estos monstruos son hijos de la Atlántida?",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 8820,
    torSlug: "atlante",
    catalogueName: "atlante",
  },
} satisfies IMyloCardEntry;
