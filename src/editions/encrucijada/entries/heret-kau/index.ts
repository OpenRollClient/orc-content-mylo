import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "339",
  name: {
    en: "Heret-Kau",
    es: "Heret-Kau",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "La carta que anule a Heret-Kau debe ser desterrado.",
  flavorText:
    "Ella vive sobre los espíritus, sobre las mentes y sobre la magia, el corazón mismo del Ken tiene su rostro.",
  behavior: [
    {
      trigger: "when-countered",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Graveyard", "AllPlay"],
          toZone: "banished",
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
          },
          binding: "event-card",
        },
      ],
    },
  ],
  source: {
    recordId: 9326,
    torSlug: "heret_-_kau",
    catalogueName: "heret-kau",
  },
} satisfies IMyloCardEntry;
