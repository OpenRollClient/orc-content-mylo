import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "293",
  name: {
    en: "Ksathra",
    es: "Ksathra",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes nombrar una carta oponente en juego y pagar 3 Oros para que tu oponente bote tantas cartas como coste tenga la carta nombrada.",
  flavorText:
    "El látigo de este hijo de Persia era fuerte y sus palabras eran de fuego: el mismo Seth se hubiese intimidado de su poder.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
          cardFlags: [],
        },
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "target-cost",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9280,
    torSlug: "ksathra",
    catalogueName: "ksathra",
  },
} satisfies IMyloCardEntry;
