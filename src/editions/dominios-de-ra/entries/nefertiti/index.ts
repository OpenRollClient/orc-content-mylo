import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Nefertiti",
    es: "Nefertiti",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "mill", "move-or-reorder"],
  abilityNotes: [
    "Ra #069. On departure either shuffle up to four Graveyard cards into your Castle or mill four from the rival Castle.",
  ],
  abilityTextEs:
    "Cuando Nefertiti salga de juego, tu oponente debe botar 4 cartas de su Mazo Castillo.",
  flavorText:
    "Tu tristeza será la misma que la de las estrellas al ver morir un milagro. Reina mía, no serás olvidada.",
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "shuffle",
              operations: [
                {
                  kind: "move-card",
                  amount: 4,
                  minCount: 0,
                  maxCount: 4,
                  select: 1,
                  optional: 1,
                  fromZones: ["Graveyard"],
                  toZone: "castle",
                  placement: "castle-shuffle",
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    kindFlags: ["Any"],
                  },
                },
              ],
            },
            { label: "mill-opponent", operations: [{ kind: "mill-opponent", amount: 4 }] },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1766,
    torSlug: "nefertiti",
    catalogueName: "nefertiti",
  },
} satisfies IMyloCardEntry;
