import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Grootslang",
    es: "Grootslang",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["destroy", "search", "move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          fromZones: "castle",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Gold"],
            flags: ["IncludeGold"],
          },
          toZone: "reserve",
          amount: 1,
        },
      ],
      activationCosts: [
        {
          kind: "destroy-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "grootslang_el_reto",
    catalogueName: "GROOTSLANG",
  },
} satisfies IMyloLocalCardEntry;
