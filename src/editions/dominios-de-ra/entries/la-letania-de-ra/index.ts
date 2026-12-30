import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "La Letania de Ra",
    es: "La Letania de Ra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "draw"],
  abilityNotes: [
    "Ra #144. Exchange the rest of your hand for the same number of cards. Draw two more if at most three remain.",
  ],
  abilityTextEs: "Baraja tu Mano en tu Mazo Castillo y roba el mismo número de cartas.",
  flavorText:
    "Señor del firmamento, amo de un mañana, amo de un ayer. Mantén tu palabra firme sobre tu creación, sobre mi pequeña vida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
          },
        },
        { kind: "draw", amount: 1, fromZones: ["Castle"], dynamicAmount: "selected-count" },
        {
          kind: "draw",
          amount: 2,
          fromZones: ["Castle"],
          condition: { kind: "max-zone-count", zones: ["Hand"], count: 3, side: "own" },
        },
      ],
      condition: { kind: "min-zone-count", zones: ["Hand"], side: "own", count: 2 },
    },
  ],
  source: {
    recordId: 1793,
    torSlug: "la-letania-de-ra",
    catalogueName: "la letania de ra",
  },
} satisfies IMyloCardEntry;
