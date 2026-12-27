import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "186",
  name: {
    en: "Las Grayas",
    es: "Las Grayas",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si en juego tienes 3 copias de Las Grayas, puedes destruirlas para buscar 2 cartas en tu Mazo Castillo y ponerlas en tu mano.",
  flavorText: "Viejas horribles, portadoras de indecibles secretos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["MatchSelfName"],
          },
        },
        {
          kind: "search-zone",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 2,
          maxCount: 2,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "controls-named-card",
        count: 3,
        side: "own",
        cardNameKey: "las-grayas",
      },
    },
  ],
  source: {
    recordId: 1698,
    torSlug: "las-grayas",
    catalogueName: "las grayas",
  },
} satisfies IMyloCardEntry;
