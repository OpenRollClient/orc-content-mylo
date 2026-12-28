import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Vishnu",
    es: "Vishnu",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Gold"],
            zones: ["GoldPlay"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "vishnu_el_reto",
    catalogueName: "VISHNU",
  },
} satisfies IMyloLocalCardEntry;
