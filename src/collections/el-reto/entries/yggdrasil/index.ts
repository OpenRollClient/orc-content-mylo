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
  abilityNotes: [
    "Shuffle the five most recent graveyard arrivals into your Castle as a group. Mythos places the resolving talisman there before effects.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 5,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          topOnly: 1,
          condition: {
            kind: "min-zone-count",
            side: "own",
            zones: ["Graveyard"],
            count: 5,
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "yggdrasil_el_reto",
    catalogueName: "YGGDRASIL",
  },
} satisfies IMyloLocalCardEntry;
