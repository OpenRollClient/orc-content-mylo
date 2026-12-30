import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "230",
  name: {
    en: "Latigo y Baston",
    es: "Latigo y Baston",
  },
  kind: "gold",
  lineage: "none",
  rarity: "gold",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  flavorText:
    "Los símbolos de Osiris nos hablan de su carácter: un hombre en el mundo, un sirviente de Ra en el cielo. El príncipe de la muerte y la resurrección es un hombre de corazón puro.",
  goldValue: 1,
  rules: { flags: ["ActiveGold"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 1,
          select: 1,
          optional: 1,
          fromZones: ["Hand"],
          condition: { kind: "min-zone-count", zones: ["Graveyard"], side: "own", count: 2 },
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            nameWord: "guerrero",
          },
        },
        {
          kind: "move-card",
          amount: 2,
          maxCount: 2,
          exactCount: 1,
          select: 1,
          binding: "selection",
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: { side: "own", area: "all", lineage: "none", flags: [], zones: ["Graveyard"] },
        },
      ],
    },
    {
      trigger: "end-turn",
      goldCost: 0,
      condition: {
        kind: "controls-named-card",
        side: "own",
        kindFlags: ["Ally"],
        nameWord: "guerrero",
      },
      operations: [
        {
          kind: "look-and-reorder",
          amount: 1,
          fromZones: ["Castle"],
          placement: "castle-top-or-bottom",
        },
      ],
    },
  ],
  source: {
    recordId: 1978,
    torSlug: "latigo-y-baston",
    catalogueName: "latigo y baston",
  },
} satisfies IMyloCardEntry;
