import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Eros",
    es: "Eros",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["search", "move-or-reorder"],
  abilityNotes: ["On your first turn you may fetch two Gold cards when this Ally enters."],
  abilityTextEs:
    "Si Eros entra en juego en tu primer turno, puedes buscar 2 oros en tu Mazo Castillo y ponerlos en tu mano.",
  flavorText: "El mundo nace y florece, mientras tú sientes la vida latiendo en tu corazón.",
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
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 2,
          maxCount: 2,
        },
      ],
      optional: 1,
      condition: {
        kind: "turn-number-min",
        count: 3,
        negated: 1,
      },
    },
  ],
  source: {
    recordId: 1525,
    torSlug: "eros",
    catalogueName: "eros",
  },
} satisfies IMyloCardEntry;
