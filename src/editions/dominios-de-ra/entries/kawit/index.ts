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
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "draw"],
  abilityNotes: [
    "Relatos de Dominios de Ra. Optional Gold search followed by an optional draw at parity or behind.",
  ],
  abilityTextEs:
    "Sólo puedes tener un Kawit en juego. Mientras Kawit esté en juego, las Habilidades de cartas oponentes que afecten a tus Oros cuestan 3 Oros adicionales.",
  flavorText:
    "Entrenada para ser la mejor defensora, pero ha crecido para ser mucho más que eso. Ha de ser reina, y quizás, algo muy superior.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          minCount: 0,
          maxCount: 1,
          optional: 1,
          fromZones: ["Castle"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Gold"],
            zones: ["Castle"],
          },
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
          optional: 1,
          condition: { kind: "gold-parity-or-behind" },
        },
      ],
    },
  ],
  source: {
    recordId: 1787,
    torSlug: "kawit",
    catalogueName: "kawit",
  },
} satisfies IMyloCardEntry;
