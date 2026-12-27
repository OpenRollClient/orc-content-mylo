import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "360",
  name: {
    en: "Baston de Aker",
    es: "Baston de Aker",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Bastón de Aker entra en juego, puedes descartar dos cartas de tu Mano para poner una carta de tu Cementerio en tu Mano. El portador gana 1 a la fuerza.",
  flavorText:
    "Los hombres del templo sonrieron, mientras el maestro preparaba la pira fúnebre. Aker sonreía en el mundo de las nieblas.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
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
              label: "discard-2-recur-1",
              operations: [
                {
                  kind: "discard-cards",
                  amount: 2,
                  target: {
                    side: "own",
                    area: "all",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    zones: ["Hand"],
                    kindFlags: ["Any"],
                  },
                },
                {
                  kind: "move-card",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    zones: ["Graveyard"],
                    kindFlags: ["Any"],
                  },
                  fromZones: ["Graveyard"],
                  toZone: "hand",
                  minCount: 1,
                  maxCount: 1,
                },
              ],
            },
          ],
          condition: {
            kind: "min-zone-count",
            count: 2,
            kindFlags: ["Any"],
            zones: ["Hand"],
            side: "own",
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9347,
    torSlug: "baston_de_aker",
    catalogueName: "baston de aker",
  },
} satisfies IMyloCardEntry;
