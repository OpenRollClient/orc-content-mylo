import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "097",
  name: {
    en: "Invunche",
    es: "Invunche",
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
          amount: -1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "invunche_el_reto",
    catalogueName: "INVUNCHE",
  },
} satisfies IMyloLocalCardEntry;
