import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Ninfas",
    es: "Ninfas",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          fromZones: "castle",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: ["MatchSelfName"],
          },
          toZone: "hand",
          amount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "ninfas_el_reto",
    catalogueName: "NINFAS",
  },
} satisfies IMyloLocalCardEntry;
