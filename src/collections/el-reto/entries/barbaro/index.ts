import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Barbaro",
    es: "Barbaro",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["mill", "restrict-actions"],
  abilityNotes: [],
  rules: {
    auras: [
      { side: "own", cardNameKey: "barbaro", uniqueInPlay: 1 },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        { kind: "mill-opponent", amount: 1, dynamicAmount: "self-force" },
      ],
    },
  ],
  source: {
    legacyId: "barbaro_el_reto",
    catalogueName: "BARBARO",
  },
} satisfies IMyloLocalCardEntry;
