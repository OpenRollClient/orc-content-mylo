import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "153",
  name: {
    en: "Hombre Pajaro",
    es: "Hombre Pajaro",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "discard"],
  abilityNotes: [
    "Reveal both hands. Each player with a talisman chooses one of their own to discard.",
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
          dynamicAmount: "own-hand-count",
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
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
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Talisman"],
          },
        },
        {
          kind: "discard-cards",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Talisman"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "hombre_pajaro_el_reto",
    catalogueName: "HOMBRE PAJARO",
  },
} satisfies IMyloLocalCardEntry;
