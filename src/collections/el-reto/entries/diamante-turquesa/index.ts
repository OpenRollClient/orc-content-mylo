import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Diamante Turquesa",
    es: "Diamante Turquesa",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [],
  source: {
    legacyId: "diamante_turquesa_el_reto",
    catalogueName: "DIAMANTE TURQUESA",
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: "castle",
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["MatchSelfName", "IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  rules: {
    flags: ["ActiveGold"],
  },
} satisfies IMyloLocalCardEntry;
