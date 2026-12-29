import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Hadas",
    es: "Hadas",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder", "play-permission"],
  abilityNotes: [],
  source: {
    legacyId: "hadas_el_reto",
    catalogueName: "HADAS",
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
          toZone: "defense",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["MatchSelfName"],
            zones: ["Castle"],
            kindFlags: ["Ally"],
          },
          placement: "free-play",
          invokeTrigger: "enter",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
