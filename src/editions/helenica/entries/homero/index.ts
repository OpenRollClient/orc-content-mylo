import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Homero",
    es: "Homero",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cada vez que Homero entre y salga del juego, puedes buscar un oro en tu Mazo Castillo y ponerlo en tu mano.",
  flavorText:
    "El poeta nos ha dejado un poderoso legado, La Iliada y La Odisea son sus obras.",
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
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1612,
    torSlug: "homero",
    catalogueName: "homero",
  },
} satisfies IMyloCardEntry;
