import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Stone of Dreams",
    es: "La Piedra de los Sueños",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: ["Find 2 Weapons in your Castle and move them to hand."],
  abilityTextEs: "Busca dos armas en tu mazo castillo y ponlas en tu mano.",
  flavorText:
    "Tus sueños son míos, y a través de ellos recorro los horizontes más lejanos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1399,
    torSlug: "la-piedra-de-los-sueos",
    catalogueName: "la piedra de los sueos",
    unityArtworkId: 523,
  },
} satisfies IMyloCardEntry;
