import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Loki",
    es: "Loki",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal"],
  abilityNotes: [
    "In Mythos the optional random inspection concerns the opposing hand. Only the caster sees the result.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 1,
          fromZones: "hand",
          random: 1,
          inspectOnly: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "loki_el_reto",
    catalogueName: "LOKI",
  },
} satisfies IMyloLocalCardEntry;
