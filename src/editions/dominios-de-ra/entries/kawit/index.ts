import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Kawit",
    es: "Kawit",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: ["Errante"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo puedes tener un Kawit en juego. Mientras Kawit esté en juego, las Habilidades de cartas oponentes que afecten a tus Oros cuestan 3 Oros adicionales.",
  flavorText:
    "Entrenada para ser la mejor defensora, pero ha crecido para ser mucho más que eso. Ha de ser reina, y quizás, algo muy superior.",
  behavior: [],
  rules: {
    flags: ["Errante"],
    auras: [
      {
        side: "own",
        kindFlags: ["Gold"],
        targetGoldTax: 3,
      },
    ],
  },
  source: {
    recordId: 1787,
    torSlug: "kawit",
    catalogueName: "kawit",
  },
} satisfies IMyloCardEntry;
