import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Rey Midas",
    es: "Rey Midas",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          minCount: 0,
          maxCount: 1,
          fromZones: ["Hand"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Gold"],
            zones: ["Hand"],
          },
          toZone: "paid",
          placement: "free-play",
          invokeTrigger: "enter",
        },
      ],
    },
  ],
  source: {
    legacyId: "rey_midas_el_reto",
    catalogueName: "REY MIDAS",
  },
} satisfies IMyloLocalCardEntry;
