import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Hada Viviana",
    es: "Hada Viviana",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [
    "Only on the following turn, deny the opposing player both effect draws and the normal end-of-turn draw.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
          restrictionFlags: ["NoDraw"],
          nextTurnOnly: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "hada_viviana_el_reto",
    catalogueName: "HADA VIVIANA",
  },
} satisfies IMyloLocalCardEntry;
