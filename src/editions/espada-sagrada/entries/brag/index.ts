import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "186",
  name: {
    en: "Brag",
    es: "Brag",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "draw"],
  abilityNotes: [
    "On entry, optionally shuffle 1 hand card into your Castle and then draw 1.",
  ],
  abilityTextEs:
    "Cuando Brag entra en juego, puedes barajar 1 carta de tu mano en tu mazo castillo. Luego robar 1 carta.",
  flavorText: "Señores del caos y la maldad, portadores de la destrucción.",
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
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-shuffle",
          minCount: 1,
          maxCount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1462,
    torSlug: "brag",
    catalogueName: "brag",
    unityArtworkId: 586,
  },
} satisfies IMyloCardEntry;
