import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Viracocha",
    es: "Viracocha",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "attack-or-block"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["attack-declaration", "block-declaration"],
      triggerFilter: { side: "opposing" },
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
          cancelDeclaration: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          select: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "viracocha_el_reto",
    catalogueName: "VIRACOCHA",
  },
} satisfies IMyloLocalCardEntry;
