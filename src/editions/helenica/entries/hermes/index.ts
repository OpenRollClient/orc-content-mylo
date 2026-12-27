import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Hermes",
    es: "Hermes",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes ver las 3 cartas superiores de cualquier Mazo Castillo y ordenarlas como quieras.",
  flavorText: "Su magia recorre el mundo, es el libre señor del conocimiento.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          modes: [
            {
              label: "own-castle",
              operations: [
                {
                  kind: "look-and-reorder",
                  amount: 3,
                  target: {
                    side: "own",
                    area: "all",
                    lineage: "none",
                    flags: [],
                  },
                  fromZones: ["Castle"],
                  placement: "castle-top",
                },
              ],
            },
            {
              label: "opposing-castle",
              operations: [
                {
                  kind: "look-and-reorder",
                  amount: 3,
                  target: {
                    side: "opposing",
                    area: "all",
                    lineage: "none",
                    flags: [],
                  },
                  fromZones: ["Castle"],
                  placement: "castle-top",
                },
              ],
            },
          ],
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1586,
    torSlug: "hermes",
    catalogueName: "hermes",
  },
} satisfies IMyloCardEntry;
