import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "265",
  name: {
    en: "Animar los Elementos",
    es: "Animar los Elementos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tu oponente bota tantas cartas de su Mazo Castillo como cartas tenga en su Mano.",
  flavorText:
    "Si haces un ejército de barro y rocas, yo haré uno de fuego y agua.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "opposing-hand-count",
        },
      ],
    },
  ],
  source: {
    recordId: 9122,
    torSlug: "animar_los_elementos",
    catalogueName: "animar los elementos",
  },
} satisfies IMyloCardEntry;
