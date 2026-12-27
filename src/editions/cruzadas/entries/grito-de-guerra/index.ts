import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Grito de Guerra",
    es: "Grito de Guerra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Tu oponente bota 2 cartas de su Mazo Castillo.",
  flavorText:
    "El cielo tiembla y la caballería ataca, hasta el relámpago caería de miedo.",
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
    recordId: 8791,
    torSlug: "grito_de_guerra",
    catalogueName: "grito de guerra",
  },
} satisfies IMyloCardEntry;
