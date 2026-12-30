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
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      condition: { kind: "opponent-turn", negated: 1 },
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
          restrictionFlags: ["NoTalismans", "NoWeapons", "NoTotems"],
          nextTurnOnly: 1,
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
