import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "150",
  name: {
    en: "Satis",
    es: "Satis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Satis entra en juego, tu oponente debe botar 2 cartas de su Mazo Castillo.",
  flavorText:
    "Las corrientes obedecen sus mandatos, mientras sus buitres custodian a los mortales. La señora del Nilo es adorada y respetada; aunque el temor nunca está lejos de su reino.",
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
  ],
  source: {
    recordId: 1898,
    torSlug: "satis",
    catalogueName: "satis",
  },
} satisfies IMyloCardEntry;
