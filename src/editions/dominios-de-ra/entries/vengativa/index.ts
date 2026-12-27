import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "138",
  name: {
    en: "Vengativa",
    es: "Vengativa",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Vengativa gana 1 a la fuerza. El portador gana 1 a la fuerza por cada Aliado oponente en juego.",
  flavorText:
    "Sedienta de sangre, esta esparta bebe del Ka de tu enemigo, dándote su poder. Te transformarás en un fiel siervo de mi diosa cobra.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
      {
        condition: "bearer-per-opposing-ally",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1886,
    torSlug: "vengativa",
    catalogueName: "vengativa",
  },
} satisfies IMyloCardEntry;
