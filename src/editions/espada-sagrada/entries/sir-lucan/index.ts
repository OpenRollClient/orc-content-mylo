import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "156",
  name: {
    en: "Sir Lucan",
    es: "Sir Lucan",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: [
    "On entry, optionally find another Sir Lucan in your Castle and put him in hand.",
  ],
  abilityTextEs:
    "Cuando entra en juego, puedes buscar otro Sir Lucan en tu mazo castillo y ponerlo en tu mano.",
  flavorText:
    "Leal a su rey, el estará a su lado aún en las peores situaciones, lo ha jurado por sus ancestros.",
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
    recordId: 1432,
    torSlug: "sir-lucan",
    catalogueName: "sir lucan",
    unityArtworkId: 556,
  },
} satisfies IMyloCardEntry;
