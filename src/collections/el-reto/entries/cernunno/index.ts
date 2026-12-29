import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "167",
  name: {
    en: "Cernunno",
    es: "Cernunno",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "search", "move-or-reorder"],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "Gold",
              operations: [
                {
                  kind: "search-zone",
                  fromZones: "castle",
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    kindFlags: ["Gold"],
                    flags: ["IncludeGold"],
                  },
                  toZone: "castle",
                  placement: "castle-top",
                  amount: 1,
                },
              ],
            },
            {
              label: "Talisman",
              operations: [
                {
                  kind: "search-zone",
                  fromZones: "castle",
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    kindFlags: ["Talisman"],
                    flags: [],
                  },
                  toZone: "castle",
                  placement: "castle-top",
                  amount: 1,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  abilityNotes: [],
  source: {
    legacyId: "cernunno_el_reto",
    catalogueName: "CERNUNNO",
  },
} satisfies IMyloLocalCardEntry;
