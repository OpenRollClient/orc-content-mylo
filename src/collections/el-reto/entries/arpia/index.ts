import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Arpia",
    es: "Arpia",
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
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
          select: 1,
          minCount: 2,
          maxCount: 2,
          exactCount: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "arpia_el_reto",
    catalogueName: "ARPIA",
  },
} satisfies IMyloLocalCardEntry;
