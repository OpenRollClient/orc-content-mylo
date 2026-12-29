import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Duende",
    es: "Duende",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: ["On entry, mill four cards from the opposing Castle."],
  source: {
    legacyId: "duende_el_reto",
    catalogueName: "DUENDE",
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
