import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Huitzilopochtli",
    es: "Huitzilopochtli",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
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
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "huitzilopochtli_el_reto",
    catalogueName: "HUITZILOPOCHTLI",
  },
} satisfies IMyloLocalCardEntry;
