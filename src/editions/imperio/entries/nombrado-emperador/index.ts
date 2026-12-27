import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Nombrado Emperador",
    es: "Nombrado Emperador",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Baraja 3 cartas de tu Cementerio a tu Mazo Castillo.",
  flavorText:
    "Augusto Emperador, tuyo es este mundo, tuyas son nuestras vidas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 3,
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
          minCount: 3,
          maxCount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 8846,
    torSlug: "nombrado_emperador",
    catalogueName: "nombrado emperador",
  },
} satisfies IMyloCardEntry;
