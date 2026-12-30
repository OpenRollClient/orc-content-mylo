import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "129",
  name: {
    en: "Maui",
    es: "Maui",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["mill", "discard"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "mill-self", amount: 2 },
        { kind: "discard-cards", amount: 1 },
      ],
    },
  ],
  source: {
    legacyId: "maui_el_reto",
    catalogueName: "MAUI",
  },
} satisfies IMyloLocalCardEntry;
