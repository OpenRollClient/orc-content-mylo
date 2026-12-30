import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "145",
  name: {
    en: "Yggdrasil",
    es: "Yggdrasil",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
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
          amount: 5,
          select: 1,
          minCount: 5,
          maxCount: 5,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold", "ExcludeSelf"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
      ],
      condition: { kind: "min-zone-count", side: "own", zones: ["Graveyard"], count: 5 },
    },
  ],
  source: {
    legacyId: "yggdrasil_el_reto",
    catalogueName: "YGGDRASIL",
  },
} satisfies IMyloLocalCardEntry;
