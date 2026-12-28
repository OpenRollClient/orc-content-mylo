import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "168",
  name: {
    en: "Horus",
    es: "Horus",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "Shuffle one opposing ally from either combat line into its owner's Castle.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          fromZones: ["Attack", "Defense"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    legacyId: "horus_el_reto",
    catalogueName: "HORUS",
  },
} satisfies IMyloLocalCardEntry;
