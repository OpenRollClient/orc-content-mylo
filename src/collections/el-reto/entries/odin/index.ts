import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "001",
  name: {
    en: "Odin",
    es: "Odin",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["search", "move-or-reorder", "uniqueness"],
  abilityNotes: [],
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      banishOnPlay: 1,
      operations: [
        {
          kind: "search-zone",
          fromZones: "castle",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Any"],
            flags: ["IncludeGold"],
          },
          toZone: "hand",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "odin_el_reto",
    catalogueName: "ODIN",
  },
} satisfies IMyloLocalCardEntry;
