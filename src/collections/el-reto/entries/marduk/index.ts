import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Marduk",
    es: "Marduk",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "draw"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          select: 1,
          amount: 4,
          maxCount: 4,
          minCount: 4,
          exactCount: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }],
      optional: 1,
    },
  ],
  source: {
    legacyId: "marduk_el_reto",
    catalogueName: "MARDUK",
  },
} satisfies IMyloLocalCardEntry;
