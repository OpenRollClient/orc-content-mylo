import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Nibelungos",
    es: "Nibelungos",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "graveyard-vigil-start",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          minCount: 0,
          maxCount: 1,
          optional: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    legacyId: "nibelungos_el_reto",
    catalogueName: "NIBELUNGOS",
  },
} satisfies IMyloLocalCardEntry;
