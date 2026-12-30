import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Ninfas",
    es: "Ninfas",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 3,
  force: 3,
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
          fromZones: ["Castle", "Graveyard"],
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
