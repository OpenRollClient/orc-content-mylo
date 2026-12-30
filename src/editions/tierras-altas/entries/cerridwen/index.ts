import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "241",
  name: {
    en: "Cerridwen",
    es: "Cerridwen",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy", "banish"],
  abilityNotes: [
    "Daana Relatos. Sacrifice to exile a cheap opposing permanent or a random card from the opposing hand.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para descartar 1 carta de tu oponente al azar.",
  flavorText:
    "La madre de los barbos y los magos, señora de vivos y muertos; ella posee las respuestas a todas tus preguntas.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      activationCosts: [{ kind: "sacrifice-self", amount: 1 }],
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "banish",
              operations: [
                {
                  kind: "banish",
                  amount: 1,
                  select: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    kindFlags: ["Any"],
                    maxCost: 2,
                    zones: ["AllPlay"],
                  },
                },
              ],
            },
            {
              label: "hand",
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
                  fromZones: ["Hand"],
                  toZone: "banished",
                  random: 1,
                  target: {
                    side: "opposing",
                    area: "single",
                    flags: ["IncludeGold"],
                    lineage: "none",
                    kindFlags: ["Any"],
                    zones: ["Hand"],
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
    recordId: 9098,
    torSlug: "cerridwen",
    catalogueName: "cerridwen",
  },
} satisfies IMyloCardEntry;
