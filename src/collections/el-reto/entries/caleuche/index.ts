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
  abilityFamilies: ["cancel-or-suppress", "attack-or-block", "restrict-actions"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["block-declaration"],
      triggerFilter: { side: "opposing" },
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
          cancelDeclaration: 1,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "restrict-action",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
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
