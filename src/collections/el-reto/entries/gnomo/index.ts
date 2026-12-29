import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Gnomo",
    es: "Gnomo",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "On entry or departure, shuffle exactly two cards from your Graveyard into your Castle if possible.",
  ],
  source: {
    legacyId: "gnomo_el_reto",
    catalogueName: "GNOMO",
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          select: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 2,
          maxCount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
          exactCount: 1,
          optional: 1,
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          select: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 2,
          maxCount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
          exactCount: 1,
          optional: 1,
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
