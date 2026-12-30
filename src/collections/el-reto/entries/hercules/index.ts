import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Hercules",
    es: "Hercules",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "permanent",
        },
      ],
    },
  ],

  source: {
    legacyId: "hercules_el_reto",
    catalogueName: "HERCULES",
  },
} satisfies IMyloLocalCardEntry;
