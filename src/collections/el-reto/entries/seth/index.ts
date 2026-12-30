import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Seth",
    es: "Seth",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "restrict-actions", "choose-mode-or-name"],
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
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
        {
          kind: "apply-aura",
          amount: 1,
          select: 1,
          useName: 1,
          nextTurnOnly: 1,
          duration: "until-next-turn",
          aura: { side: "opposing", denyPlays: 1 },
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["AnyNonGold"],
            zones: ["Hand"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "seth_el_reto",
    catalogueName: "SETH",
  },
} satisfies IMyloLocalCardEntry;
