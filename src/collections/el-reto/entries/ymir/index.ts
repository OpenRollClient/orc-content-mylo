import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Ymir",
    es: "Ymir",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["attack-declaration"],
      triggerFilter: { side: "opposing" },
      operations: [{ kind: "cancel-ability-or-attack", amount: 1 }],
    },
  ],
  source: {
    legacyId: "ymir_el_reto",
    catalogueName: "YMIR",
  },
} satisfies IMyloLocalCardEntry;
