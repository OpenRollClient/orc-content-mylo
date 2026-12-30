import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Wondjinas",
    es: "Wondjinas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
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
          amount: 0,
          swapPrintedStats: 1,
          duration: "turn",
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "wondjinas_el_reto",
    catalogueName: "WONDJINAS",
  },
} satisfies IMyloLocalCardEntry;
