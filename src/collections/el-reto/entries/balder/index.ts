import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "157",
  name: {
    en: "Balder",
    es: "Balder",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Return this ally to its owner's hand after destruction."],
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    legacyId: "balder_el_reto",
    catalogueName: "BALDER",
  },
} satisfies IMyloLocalCardEntry;
