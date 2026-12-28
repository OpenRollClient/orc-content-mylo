import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "131",
  name: {
    en: "Indra",
    es: "Indra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "discard"],
  abilityNotes: [
    "Inspect the opposing hand before deciding whether to discard one of its Gold cards.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 0,
          fromZones: ["Hand"],
          dynamicAmount: "opposing-hand-count",
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Gold"],
          },
        },
      ],
      optional: 1,
    },
  ],
  source: {
    legacyId: "indra_el_reto",
    catalogueName: "INDRA",
  },
} satisfies IMyloLocalCardEntry;
