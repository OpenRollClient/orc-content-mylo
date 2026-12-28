import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Pegaso",
    es: "Pegaso",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          duration: "permanent",
          select: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "pegaso_el_reto",
    catalogueName: "PEGASO",
  },
} satisfies IMyloLocalCardEntry;
