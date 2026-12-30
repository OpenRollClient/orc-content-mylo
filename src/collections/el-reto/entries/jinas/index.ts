import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Jinas",
    es: "Jinas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "choose-mode-or-name", "look-or-reveal"],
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
              label: "talisman",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  revealSelection: 1,
                  fromZones: ["Castle"],
                  toZone: "hand",
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    kindFlags: ["Talisman"],
                  },
                },
              ],
            },
            {
              label: "ally",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  revealSelection: 1,
                  fromZones: ["Castle"],
                  toZone: "hand",
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    kindFlags: ["Ally"],
                    maxCost: 4,
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    legacyId: "jinas_el_reto",
    catalogueName: "JINAS",
  },
} satisfies IMyloLocalCardEntry;
