import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "156",
  name: {
    en: "Guillermo Tell",
    es: "Guillermo Tell",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "look-or-reveal", "discard"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          chooseKind: "choose-card-name",
          amount: 1,
          publicNamePool: [],
        },
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 0,
          dynamicAmount: "opposing-hand-count",
          fromZones: ["Hand"],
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
          ifNamedInHand: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["MatchChosenName", "IncludeGold"],
          },
        },
      ],
    },
  ],
  source: {
    legacyId: "guillermo_tell_el_reto",
    catalogueName: "GUILLERMO TELL",
  },
} satisfies IMyloLocalCardEntry;
