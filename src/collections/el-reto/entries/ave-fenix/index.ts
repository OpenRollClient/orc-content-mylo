import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Ave Fenix",
    es: "Ave Fenix",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "banish", "resource-cost"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          minCount: 2,
          maxCount: 2,
          exactCount: 1,
          select: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold", "ExcludeSelf"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
          toZone: "castle",
          placement: "castle-bottom",
        },
      ],
      optional: 1,
    },
    {
      trigger: "while-in-graveyard",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          asCost: 1,
          amount: 2,
          minCount: 2,
          maxCount: 2,
          exactCount: 1,
          select: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold", "ExcludeSelf"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Graveyard"],
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
          toZone: "hand",
        },
      ],
      unlimitedUses: 1,
      alsoDuringCombat: 1,
    },
  ],
  source: {
    legacyId: "ave_fenix_el_reto",
    catalogueName: "AVE FENIX",
  },
} satisfies IMyloLocalCardEntry;
