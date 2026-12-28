import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Caleuche",
    es: "Caleuche",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions", "attack-or-block"],
  abilityNotes: [],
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
            kindFlags: ["Ally"],
            flags: [],
          },
          restrictionFlags: ["NoBlock"],
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "caleuche_el_reto",
    catalogueName: "CALEUCHE",
  },
} satisfies IMyloLocalCardEntry;
