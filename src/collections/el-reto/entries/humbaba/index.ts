import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Humbaba",
    es: "Humbaba",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "On destruction choose one opposing Gold card from either Gold zone to return to hand.",
  ],
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Gold"],
          },
          fromZones: ["GoldPlay"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    legacyId: "humbaba_el_reto",
    catalogueName: "HUMBABA",
  },
} satisfies IMyloLocalCardEntry;
