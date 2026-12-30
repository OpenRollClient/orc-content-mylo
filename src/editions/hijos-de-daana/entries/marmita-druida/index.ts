import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "232",
  name: {
    en: "Marmita Druida",
    es: "Marmita Druida",
  },
  kind: "gold",
  lineage: "none",
  rarity: "vassal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "draw", "move-or-reorder"],
  abilityNotes: [
    "Daana Anniversary. May show a Druid from hand for a draw and recover one card at turn end with two Druid Allies.",
  ],
  flavorText: "Hecha del mejor material, son símbolos del poder de todo druida.",
  goldValue: 1,
  rules: { flags: ["ActiveGold"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 1,
          select: 1,
          optional: 1,
          fromZones: ["Hand"],
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold"],
            nameWord: "druida",
            lineage: "none",
            zones: ["Hand"],
          },
        },
        { kind: "draw", amount: 1, dynamicAmount: "selected-count", fromZones: ["Castle"] },
      ],
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      condition: {
        kind: "controls-named-card",
        side: "own",
        nameWord: "druida",
        kindFlags: ["Ally"],
        count: 2,
      },
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9089,
    torSlug: "marmita_druida",
    catalogueName: "marmita druida",
  },
} satisfies IMyloCardEntry;
