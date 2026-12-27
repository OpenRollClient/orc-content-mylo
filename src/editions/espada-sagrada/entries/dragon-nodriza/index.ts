import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "166",
  name: {
    en: "Broodmother Dragon",
    es: "Dragón Nodriza",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, optionally find another copy in your Castle and put it in hand.",
  ],
  abilityTextEs:
    "Cuando entra en juego, puedes buscar otra copia de Dragón Nodriza en tu mazo castillo y ponerla en tu mano.",
  flavorText:
    "Ella cuida a los recién nacidos como si fueran propios y moriría antes de dejar que alguien los toque.",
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
    recordId: 1442,
    torSlug: "dragon-nodriza",
    catalogueName: "dragon nodriza",
    unityArtworkId: 566,
  },
} satisfies IMyloCardEntry;
