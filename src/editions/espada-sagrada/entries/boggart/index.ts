import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "185",
  name: {
    en: "Boggart",
    es: "Boggart",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "mill", "discard"],
  abilityNotes: [
    "When destroyed, the opponent chooses to mill 2 from their Castle or discard 1 from hand.",
  ],
  abilityTextEs:
    "Si Boggart es destruido, tu oponente elige entre botar 2 cartas de su mazo castillo o descartar 1 de su mano.",
  flavorText: "Criaturas de magia y sueño, señores de una época pasada.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "opponent-choice",
          amount: 0,
          punisherCost: {
            kind: "discard-hand",
            amount: 1,
          },
          fallbackOperations: [
            {
              kind: "mill-opponent",
              amount: 2,
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1461,
    torSlug: "boggart",
    catalogueName: "boggart",
    unityArtworkId: 585,
  },
} satisfies IMyloCardEntry;
