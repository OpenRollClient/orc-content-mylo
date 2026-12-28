import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Pixies",
    es: "Pixies",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [
    "Prevent the opposing player from spending reserve and temporary Gold during the current turn. Free plays remain available.",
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
          restrictionFlags: ["NoGoldPayment"],
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "pixies_el_reto",
    catalogueName: "PIXIES",
  },
} satisfies IMyloLocalCardEntry;
