import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Sisiutil",
    es: "Sisiutil",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "resource-cost"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
            kindFlags: ["Ally"],
            zones: ["AllPlay"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      alsoDuringCombat: 1,
    },
  ],
  source: {
    legacyId: "sisiutil_el_reto",
    catalogueName: "SISIUTIL",
  },
} satisfies IMyloLocalCardEntry;
