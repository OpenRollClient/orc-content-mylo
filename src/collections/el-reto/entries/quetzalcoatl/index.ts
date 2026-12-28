import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Quetzalcoatl",
    es: "Quetzalcoatl",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "For this turn only, ordinary defenders can block the selected evasive ally.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["RequiresUnblockable"],
            kindFlags: ["Ally"],
          },
          combatFlags: ["CanBeBlocked"],
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "quetzalcoatl_el_reto",
    catalogueName: "QUETZALCOATL",
  },
} satisfies IMyloLocalCardEntry;
