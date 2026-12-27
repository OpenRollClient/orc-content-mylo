import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "209",
  name: {
    en: "Honda Milisiana",
    es: "Honda Milisiana",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que el portador de Honda Miliciana sea declarado atacante, tu oponente debe botar 2 cartas.",
  flavorText:
    "Es práctica y veloz... Casi tanto como un arco y flecha, pero menos maligna y sanguinaria. Una pena.",
  behavior: [
    {
      trigger: "attack",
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
    recordId: 1957,
    torSlug: "honda-milisiana",
    catalogueName: "honda milisiana",
  },
} satisfies IMyloCardEntry;
