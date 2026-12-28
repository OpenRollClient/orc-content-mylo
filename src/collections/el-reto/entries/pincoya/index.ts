import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Pincoya",
    es: "Pincoya",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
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
          amount: 1,
          target: {
            side: "any",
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
    legacyId: "pincoya_el_reto",
    catalogueName: "PINCOYA",
  },
} satisfies IMyloLocalCardEntry;
