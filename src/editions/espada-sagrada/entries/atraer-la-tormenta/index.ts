import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Summon the Storm",
    es: "Atraer la Tormenta",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "mill", "choose-mode-or-name"],
  abilityNotes: [
    "Cancel an opposing card unless that opponent chooses to mill 3 from their Castle.",
    "Exclude Gold.",
  ],
  abilityTextEs:
    "Anula una carta oponente, a menos que éste bote 3 cartas. Atraer la Tormenta no afecta a los oros.",
  flavorText:
    "La hechicera comenzó su oscuro hechizo, luego el cielo se volvió una sombra, hasta el más valiente sintió que el temor devoraba su corazón.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "opponent-choice",
          amount: 0,
          punisherCost: {
            kind: "mill-self",
            amount: 3,
          },
          fallbackOperations: [
            {
              kind: "counter-play",
              amount: 1,
            },
          ],
        },
      ],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["AnyNonGold"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 1333,
    torSlug: "atraer-la-tormenta",
    catalogueName: "atraer la tormenta",
    unityArtworkId: 457,
  },
} satisfies IMyloCardEntry;
