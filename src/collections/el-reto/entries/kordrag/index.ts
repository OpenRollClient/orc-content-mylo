import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Kordrag",
    es: "Kordrag",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "destroy"],
  abilityNotes: [],
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            excludeLineage: "knight",
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "kordrag_el_reto",
    catalogueName: "KORDRAG",
  },
} satisfies IMyloLocalCardEntry;
