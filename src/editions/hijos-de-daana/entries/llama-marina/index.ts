import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Llama Marina",
    es: "Llama Marina",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Daana Anniversary. Recycle two cards of any kind from your graveyard."],
  abilityTextEs:
    "En tu Fase de Vigilia puedes barajar en tu Mazo Castillo hasta 2 aliados de raza Héroe que tengas en tu Cementerio.",
  flavorText:
    "Bajo el mar vive la llama de Irlanda, que hará surgir héroes, donde sólo había pena y dolor.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 2,
          minCount: 2,
          maxCount: 2,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Graveyard"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8916,
    torSlug: "llama_marina",
    catalogueName: "llama marina",
  },
} satisfies IMyloCardEntry;
