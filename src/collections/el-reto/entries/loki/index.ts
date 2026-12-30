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
  abilityFamilies: ["look-or-reveal", "discard"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 1,
          dynamicAmount: "opposing-hand-count",
          fromZones: "hand",
          target: { side: "opposing", area: "all", lineage: "none", flags: [] },
        },
        {
          kind: "discard-cards",
          amount: 1,
          target: { side: "opposing", area: "all", lineage: "none", flags: [] },
        },
      ],
      condition: { kind: "min-zone-count", side: "opposing", zones: ["Hand"], count: 1 },
    },
  ],
  source: {
    legacyId: "loki_el_reto",
    catalogueName: "LOKI",
  },
} satisfies IMyloLocalCardEntry;
