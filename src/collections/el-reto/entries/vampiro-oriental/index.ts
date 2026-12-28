import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Vampiro Oriental",
    es: "Vampiro Oriental",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["draw", "discard"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "discard-cards",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "vampiro_oriental_el_reto",
    catalogueName: "VAMPIRO ORIENTAL",
  },
} satisfies IMyloLocalCardEntry;
