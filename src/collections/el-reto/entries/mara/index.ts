import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Mara",
    es: "Mara",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: ["SelfOnly"],
          },
          fromZones: "graveyard",
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    legacyId: "mara_el_reto",
    catalogueName: "MARA",
  },
} satisfies IMyloLocalCardEntry;
