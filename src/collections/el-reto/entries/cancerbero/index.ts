import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Cancerbero",
    es: "Cancerbero",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy", "search", "move-or-reorder"],
  abilityNotes: [
    "Mythos resolves the optional search after destruction. Move exactly two Gold cards to hand or decline.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "search-zone",
          amount: 2,
          optional: 1,
          exactCount: 1,
          requireDestroyed: 1,
          fromZones: "castle",
          toZone: "hand",
          condition: {
            kind: "min-zone-count",
            count: 2,
            side: "own",
            kindFlags: ["Gold"],
            zones: ["Castle"],
          },
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Gold"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "cancerbero_el_reto",
    catalogueName: "CANCERBERO",
  },
} satisfies IMyloLocalCardEntry;
