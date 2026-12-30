import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Ser Abominable",
    es: "Ser Abominable",
  },
  kind: "ally",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: 0,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "copy-card",
          copyForceAndAbilities: 1,
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: ["ExcludeSelf"],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      alsoDuringCombat: 1,
    },
  ],
  source: {
    legacyId: "ser_abominable_el_reto",
    catalogueName: "SER ABOMINABLE",
  },
} satisfies IMyloLocalCardEntry;
