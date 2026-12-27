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
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia puedes barajar en tu Mazo Castillo hasta 2 aliados de raza Héroe que tengas en tu Cementerio.",
  flavorText:
    "Bajo el mar vive la llama de Irlanda, que hará surgir héroes, donde sólo había pena y dolor.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "hero",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 0,
          maxCount: 2,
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
