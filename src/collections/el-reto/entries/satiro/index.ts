import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Satiro",
    es: "Satiro",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
  source: {
    legacyId: "satiro_el_reto",
    catalogueName: "SATIRO",
  },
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
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
