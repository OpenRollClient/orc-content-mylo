import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Hydra",
    es: "Hydra",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "draw"],
  abilityNotes: [
    "Draw a card on entry. At the end of your turn you may shuffle one Graveyard card into your Castle.",
  ],
  source: {
    legacyId: "hydra_el_reto",
    catalogueName: "HYDRA",
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
        },
      ],
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
          optional: 1,
        },
      ],
    },
  ],
} satisfies IMyloLocalCardEntry;
