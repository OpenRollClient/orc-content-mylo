import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Sir Galahad",
    es: "Sir Galahad",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "move-or-reorder"],
  abilityNotes: [],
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
              label: "gold",
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
                  select: 1,
                  fromZones: ["Graveyard"],
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    kindFlags: ["Gold"],
                    zones: ["Graveyard"],
                  },
                  toZone: "hand",
                },
              ],
            },
            {
              label: "weapon",
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
                  select: 1,
                  fromZones: ["Graveyard"],
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    kindFlags: ["Weapon"],
                    zones: ["Graveyard"],
                  },
                  toZone: "hand",
                },
              ],
            },
            { label: "skip", operations: [] },
          ],
        },
      ],
    },
  ],
  source: {
    legacyId: "sir_galahad_el_reto",
    catalogueName: "SIR GALAHAD",
  },
} satisfies IMyloLocalCardEntry;
