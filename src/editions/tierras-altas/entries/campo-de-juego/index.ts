import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "356",
  name: {
    en: "Campo de Juego",
    es: "Campo de Juego",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras campo de juego este en juego. Todos tus aliados ganan 1 a la fuerza",
  flavorText:
    "Representas a tu clan, no lo olvides, tu fuerza nos representa a todos.",
  rules: {
    forceModifiers: [
      {
        condition: "all-own-allies",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9213,
    torSlug: "campo_de_juego",
    catalogueName: "campo de juego",
  },
} satisfies IMyloCardEntry;
