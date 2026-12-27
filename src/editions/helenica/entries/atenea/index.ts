import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Atenea",
    es: "Atenea",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Atenea entra en juego, elige 4 cartas de tu Cementerio y barájalas con tu Mazo Castillo.",
  flavorText: "Triunfante reina de Atenas, dame tu gracia y tu iluminación.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 4,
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
          minCount: 4,
          maxCount: 4,
        },
      ],
    },
  ],
  source: {
    recordId: 1523,
    torSlug: "atenea",
    catalogueName: "atenea",
  },
} satisfies IMyloCardEntry;
