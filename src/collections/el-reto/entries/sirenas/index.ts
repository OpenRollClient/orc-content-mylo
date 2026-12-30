import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Sirenas",
    es: "Sirenas",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "attack-or-block", "resource-cost", "mill"],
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
          millPerDeclaration: 2,
          minCount: 1,
        },
      ],
      unlimitedUses: 1,
    },
  ],
  source: {
    legacyId: "sirenas_el_reto",
    catalogueName: "SIRENAS",
  },
} satisfies IMyloLocalCardEntry;
