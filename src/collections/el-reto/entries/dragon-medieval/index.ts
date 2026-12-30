import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Dragon Medieval",
    es: "Dragon Medieval",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 8,
  force: 6,
  printedKeywords: ["Unblockable", "Fury"],
  abilityFamilies: ["attack-or-block", "destroy"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable", "AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 2,
          select: 1,
          exactCount: 1,
          maxCount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "dragon_medieval_el_reto",
    catalogueName: "DRAGON MEDIEVAL",
  },
} satisfies IMyloLocalCardEntry;
