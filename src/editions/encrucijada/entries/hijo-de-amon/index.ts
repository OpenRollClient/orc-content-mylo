import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "284",
  name: {
    en: "Hijo de Amon",
    es: "Hijo de Amon",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Cuando entra en juego, puedes botar 2 cartas para barajar 3.",
  flavorText:
    "Es importante que el hijo de Amón no sea atrapado por los tiranos. Ellos acabarían con la única esperanza del pueblo.",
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
              label: "decline",
              operations: [],
            },
            {
              label: "mill-2-shuffle-3",
              operations: [
                {
                  kind: "mill-self",
                  amount: 2,
                },
                {
                  kind: "move-card",
                  amount: 3,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    zones: ["Graveyard"],
                    kindFlags: ["Any"],
                  },
                  fromZones: ["Graveyard"],
                  toZone: "castle",
                  placement: "castle-shuffle",
                  minCount: 3,
                  maxCount: 3,
                },
              ],
            },
          ],
          condition: {
            kind: "min-zone-count",
            count: 2,
            kindFlags: ["Any"],
            zones: ["Castle"],
            side: "own",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9271,
    torSlug: "hijo_de_amon",
    catalogueName: "hijo de amon",
  },
} satisfies IMyloCardEntry;
