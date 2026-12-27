import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Pandora",
    es: "Pandora",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Pandora entra en juego, puedes barajar 1 carta de tu mano en tu Mazo Castillo y luego robar 1 carta.",
  flavorText:
    "La primera mujer abrió su caja y de ella brotaron miles de portentos que jamás debieron ver la luz del sol.",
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
      condition: {
        kind: "min-zone-count",
        count: 1,
        lineage: "none",
        kindFlags: ["Any"],
        zones: ["Hand"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1660,
    torSlug: "pandora",
    catalogueName: "pandora",
  },
} satisfies IMyloCardEntry;
