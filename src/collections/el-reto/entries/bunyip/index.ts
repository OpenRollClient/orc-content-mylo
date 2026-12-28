import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "054",
  name: {
    en: "Bunyip",
    es: "Bunyip",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          amount: 1,
          select: 1,
        },
      ],
    },
  ],
  source: {
    legacyId: "bunyip_el_reto",
    catalogueName: "BUNYIP",
  },
} satisfies IMyloLocalCardEntry;
