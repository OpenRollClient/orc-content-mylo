import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Sir Beufort",
    es: "Sir Beufort",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si juegas a Sir Beufort en tu primer turno, no se podrán generar Oros hasta el final del juego.",
  flavorText:
    "Suya es la misión de encontrar el nombre de Dios, antes de que alguien más lo haga.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            preventGoldGeneration: 1,
          },
          duration: "permanent",
          condition: {
            kind: "turn-number-min",
            count: 3,
            negated: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8757,
    torSlug: "sir_beufort",
    catalogueName: "sir beufort",
  },
} satisfies IMyloCardEntry;
