import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Wondjinas",
    es: "Wondjinas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "In Mythos, set each ally currently in play on either side to its own printed Gold cost until the end of this turn. Costs stay unchanged.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          dynamicAmount: "target-cost",
          duration: "turn",
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "wondjinas_el_reto",
    catalogueName: "WONDJINAS",
  },
} satisfies IMyloLocalCardEntry;
