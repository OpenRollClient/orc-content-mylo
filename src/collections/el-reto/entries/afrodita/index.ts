import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Afrodita",
    es: "Afrodita",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "move-or-reorder", "banish"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      condition: { kind: "min-zone-count", side: "opposing", zones: ["Castle"], count: 3 },
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          topLimit: 3,
          fromZones: ["Castle"],
          target: {
            side: "opposing",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Castle"],
          },
        },
        {
          kind: "look-and-reorder",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["Castle"],
          placement: "castle-top",
        },
      ],
    },
  ],
  source: {
    legacyId: "afrodita_el_reto",
    catalogueName: "AFRODITA",
  },
} satisfies IMyloLocalCardEntry;
