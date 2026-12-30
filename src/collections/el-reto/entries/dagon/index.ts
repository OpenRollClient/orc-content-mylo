import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Dagon",
    es: "Dagon",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,

      operations: [
        {
          kind: "look-and-reorder",
          amount: 1,
          fromZones: "hand",
          random: 1,
          inspectOnly: 1,
          target: {
            side: "opposing",
            area: "single",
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
