import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "292",
  name: {
    en: "Ayu",
    es: "Ayu",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Ayu sea declarado atacante, tu oponente debe botar 1 carta de su Mazo Castillo por cada Tótem que tengas en juego.",
  flavorText:
    "Del sudán ha llegado uno de los más extraños Sacerdotes, ha jurado lealtad a Amón, pero sus palabras son tan oscuras como lo es su piel. Aún así es un embajador de respeto. Alejandría no ha de cerrarse para nadie.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "own-totem-count",
        },
      ],
    },
  ],
  source: {
    recordId: 9279,
    torSlug: "ayu",
    catalogueName: "ayu",
  },
} satisfies IMyloCardEntry;
