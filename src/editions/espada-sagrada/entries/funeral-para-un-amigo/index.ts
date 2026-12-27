import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "196",
  name: {
    en: "Funeral for a Friend",
    es: "Funeral para un Amigo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Shuffle one Ally from your graveyard into your Castle."],
  abilityTextEs: "Baraja del cementerio a tu mazo castillo un Aliado.",
  flavorText:
    "La vida de un caballero es corta, y cuando cae sus glorias deben ser cantadas con alegría y honor.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1472,
    torSlug: "funeral-para-un-amigo",
    catalogueName: "funeral para un amigo",
    unityArtworkId: 596,
  },
} satisfies IMyloCardEntry;
