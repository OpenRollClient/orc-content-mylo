import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "135",
  name: {
    en: "Crystal Totem",
    es: "Tótem de Cristal",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "move-or-reorder"],
  abilityNotes: [
    "During your vigil, once per turn optionally pay 3 Gold to shuffle a Talisman from your graveyard into your Castle.",
  ],
  abilityTextEs:
    "En tu fase de vigilia y una vez por turno, puedes pagar 3 de oro para barajar un Talismán de tu cementerio a tu mazo castillo.",
  flavorText:
    "Preciosa gema, canta a mi espíritu cuando mi alma deje este mundo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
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
            kindFlags: ["Talisman"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1411,
    torSlug: "totem-de-cristal",
    catalogueName: "totem de cristal",
    unityArtworkId: 535,
  },
} satisfies IMyloCardEntry;
