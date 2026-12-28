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
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [
    "Resolve during the opposing Vigil before attackers are declared.",
  ],
  behavior: [
    {
      trigger: "response-play",
      responseTriggers: ["vigil-phase"],
      triggerFilter: {
        side: "opposing",
      },
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 1,
          duration: "turn",
          restrictionFlags: ["NoAttack"],
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "ymir_el_reto",
    catalogueName: "YMIR",
  },
} satisfies IMyloLocalCardEntry;
