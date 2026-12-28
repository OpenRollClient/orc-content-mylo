import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "150",
  name: {
    en: "Haiit",
    es: "Haiit",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [
    "Add two temporary Gold to the pool after paying for the talisman.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          goldMode: "virtual-pool",
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "haiit_el_reto",
    catalogueName: "HAIIT",
  },
} satisfies IMyloLocalCardEntry;
