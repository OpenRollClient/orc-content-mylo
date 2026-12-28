import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "006",
  name: {
    en: "Gorgonas",
    es: "Gorgonas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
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
          kind: "set-force",
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          duration: "turn",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    legacyId: "gorgonas_el_reto",
    catalogueName: "GORGONAS",
  },
} satisfies IMyloLocalCardEntry;
