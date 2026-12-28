import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Pan-gu",
    es: "Pan-gu",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "hand",
          select: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
            kindFlags: ["Talisman"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "pan-gu_el_reto",
    catalogueName: "PAN-GU",
  },
} satisfies IMyloLocalCardEntry;
