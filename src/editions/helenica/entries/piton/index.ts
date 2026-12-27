import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Piton",
    es: "Piton",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, si tu oponente tiene a Apolo en juego, puedes robar 1 carta.",
  flavorText:
    "Nacido como un dragón, hará frente a Apolo, aunque le cueste la vida.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "opposing",
        cardNameKey: "apolo",
      },
    },
  ],
  source: {
    recordId: 1596,
    torSlug: "piton",
    catalogueName: "piton",
  },
} satisfies IMyloCardEntry;
