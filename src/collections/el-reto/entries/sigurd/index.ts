import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Sigurd",
    es: "Sigurd",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "banish"],
  abilityNotes: [],
  rules: { combat: { requireBlocker: { lineage: "knight" } } },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          select: 1,
          amount: 2,
          maxCount: 2,
          minCount: 2,
          exactCount: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
          toZone: "banished",
        },
      ],
    },
  ],
  source: {
    legacyId: "sigurd_el_reto",
    catalogueName: "SIGURD",
  },
} satisfies IMyloLocalCardEntry;
