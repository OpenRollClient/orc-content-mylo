import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "149",
  name: {
    en: "Kelpie",
    es: "Kelpie",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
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
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "vampire",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "kelpie_el_reto",
    catalogueName: "KELPIE",
  },
} satisfies IMyloLocalCardEntry;
