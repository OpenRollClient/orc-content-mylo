import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "109",
  name: {
    en: "Wolves of Avalon",
    es: "Lobos de Ávalon",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, optionally find another copy in your Castle and put it in hand.",
  ],
  abilityTextEs:
    "Cuando Lobos de Avalon entra en juego, puedes buscar otro Lobos de Avalon en tu mazo castillo y ponerlo en tu mano.",
  flavorText:
    "Fieras Hermosas recorren el hilo de plata que les tiende la luna, presagios de alegría y buena caza llegan con ellos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["MatchSelfName"],
            zones: ["Castle"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1385,
    torSlug: "lobos-de-avalon",
    catalogueName: "lobos de avalon",
    unityArtworkId: 509,
  },
} satisfies IMyloCardEntry;
