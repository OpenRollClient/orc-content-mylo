import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Dagon",
    es: "Dagon",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: ["Reveal every card remaining in your hand on entry."],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 0,
          fromZones: ["Hand"],
          dynamicAmount: "own-hand-count",
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "dagon_el_reto",
    catalogueName: "DAGON",
  },
} satisfies IMyloLocalCardEntry;
