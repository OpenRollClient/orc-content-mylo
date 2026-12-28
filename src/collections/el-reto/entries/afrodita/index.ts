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
  abilityFamilies: ["look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "Only the caster inspects and orders up to three cards atop the opposing Castle.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 3,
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
