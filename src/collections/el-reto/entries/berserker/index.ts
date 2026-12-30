import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Berserker",
    es: "Berserker",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "destroy", "draw"],
  abilityNotes: [],
  rules: { flags: ["AttackOnEntry"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-combat" },
      operations: [
        {
          kind: "destroy",
          amount: 1,
          finishBeforeDeparture: 1,
          target: { side: "own", area: "single", lineage: "none", kindFlags: ["Ally"], flags: [] },
        },
        { kind: "draw", amount: 2, fromZones: "castle", requireDestroyed: 1 },
      ],
    },
  ],
  source: {
    legacyId: "berserker_el_reto",
    catalogueName: "BERSERKER",
  },
} satisfies IMyloLocalCardEntry;
