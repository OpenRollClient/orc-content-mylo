import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Aquiles",
    es: "Aquiles",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 6,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "draw", "move-or-reorder", "destroy"],
  abilityNotes: [
    "Hellenic anniversary #072. On entry or departure choose draw, recycle one card or pass. Blocking causes destruction at turn end.",
  ],
  abilityTextEs: "Si Aquiles modifica su fuerza, es destruido.",
  flavorText: "Hijo de una musa, el más poderoso de los hombres sólo tiene un punto débil.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }] },
            {
              label: "shuffle",
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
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
            { label: "skip", operations: [] },
          ],
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "draw-1", operations: [{ kind: "draw", amount: 1, fromZones: ["Castle"] }] },
            {
              label: "shuffle",
              operations: [
                {
                  kind: "move-card",
                  amount: 1,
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
            { label: "skip", operations: [] },
          ],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [{ kind: "schedule-self-destruction", amount: 0 }],
    },
  ],
  source: {
    recordId: 1539,
    torSlug: "aquiles",
    catalogueName: "aquiles",
  },
} satisfies IMyloCardEntry;
