import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Las Musas",
    es: "Las Musas",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [
    "In Mythos, each Muse adds one Gold to an opposing Talisman affecting another friendly Muse, including area effects. Each source charges only once per cast.",
  ],
  abilityTextEs: "Durante el turno en que Las Musas entra en juego, no se pueden jugar Talismánes.",
  flavorText:
    "Ahondando en el espíritu todo es más leve, se penetra en la lejanía que inunda el alma con el susurro de una musa.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        nameWord: "musa",
        alternateNameWord: "musas",
        excludeSelf: 1,
        targetGoldTax: 1,
        taxTargetsOnly: 1,
        taxKindFlags: ["Talisman"],
      },
    ],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          modes: [
            {
              label: "own-castle",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    kindFlags: ["Any"],
                    nameWord: "musa",
                    alternateNameWord: "musas",
                  },
                  fromZones: ["Castle"],
                  toZone: "hand",
                },
              ],
            },
            {
              label: "own-graveyard",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    kindFlags: ["Any"],
                    nameWord: "musa",
                    alternateNameWord: "musas",
                  },
                  fromZones: ["Graveyard"],
                  toZone: "hand",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1616,
    torSlug: "las-musas",
    catalogueName: "las musas",
  },
} satisfies IMyloCardEntry;
