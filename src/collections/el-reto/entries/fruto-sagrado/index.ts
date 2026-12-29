import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Fruto Sagrado",
    es: "Fruto Sagrado",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "search"],
  abilityNotes: [],
  source: {
    legacyId: "fruto_sagrado_el_reto",
    catalogueName: "FRUTO SAGRADO",
  },
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          amount: 2,
          exactCount: 1,
          revealSelection: 1,
          condition: {
            kind: "min-zone-count",
            side: "own",
            zones: ["Graveyard"],
            count: 2,
          },
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
