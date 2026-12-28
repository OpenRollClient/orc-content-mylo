import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "136",
  name: {
    en: "Krishna",
    es: "Krishna",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["mill"],
  abilityNotes: [
    "Move the top card of your own Castle to your graveyard on entry.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "krishna_el_reto",
    catalogueName: "KRISHNA",
  },
} satisfies IMyloLocalCardEntry;
