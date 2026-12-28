import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Hercules",
    es: "Hercules",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            battleParticipant: 1,
          },
          duration: "permanent",
        },
      ],
    },
  ],
  rules: {
    flags: ["BattleOnly"],
  },
  source: {
    legacyId: "hercules_el_reto",
    catalogueName: "HERCULES",
  },
} satisfies IMyloLocalCardEntry;
