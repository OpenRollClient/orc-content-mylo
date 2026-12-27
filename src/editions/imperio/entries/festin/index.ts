import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Festin",
    es: "Festin",
  },
  kind: "gold",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si Festín está en tu reserva, puedes descartar dos cartas para robar una carta.",
  flavorText: "Pocos gozan de este banquete, con delicias dignas de un dios.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 2,
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        lineage: "none",
        kindFlags: ["Gold"],
        zones: ["Reserve"],
      },
    },
  ],
  source: {
    recordId: 8857,
    torSlug: "festin",
    catalogueName: "festin",
  },
} satisfies IMyloCardEntry;
