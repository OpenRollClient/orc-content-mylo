import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Pixie",
    es: "Pixie",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "draw", "search", "move-or-reorder"],
  abilityNotes: [
    "During your vigil, if you have Morgana in play, optionally choose a mode.",
    "Draw 3, or find 2 cards in your graveyard and shuffle them into your Castle.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y sólo si tienes a Morgana en juego, puedes elegir entre robar 3 cartas o buscar 2 en tu cementerio y barajarlas en tu mazo castillo.",
  flavorText: "Suya es la labor de cuidar de los bosques y a sus habitantes.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "draw-3",
              operations: [
                {
                  kind: "draw",
                  amount: 3,
                  fromZones: "castle",
                },
              ],
            },
            {
              label: "shuffle-2-from-graveyard",
              operations: [
                {
                  kind: "search-zone",
                  amount: 2,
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
                  minCount: 2,
                  maxCount: 2,
                },
              ],
            },
          ],
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "own",
        cardNameKey: "morgana",
      },
    },
  ],
  source: {
    recordId: 1386,
    torSlug: "pixie",
    catalogueName: "pixie",
    unityArtworkId: 510,
  },
} satisfies IMyloCardEntry;
