import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Millalobo",
    es: "Millalobo",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "mill"],
  abilityNotes: [],
  rules: { protectionFlags: ["CannotAttack"] },
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        { kind: "mill-opponent", amount: 1, dynamicAmount: "target-force" },
      ],
    },
  ],
  source: {
    legacyId: "millalobo_el_reto",
    catalogueName: "MILLALOBO",
  },
} satisfies IMyloLocalCardEntry;
