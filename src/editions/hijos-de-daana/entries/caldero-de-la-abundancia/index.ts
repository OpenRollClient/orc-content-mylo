import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Caldero de la Abundancia",
    es: "Caldero de la Abundancia",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, juega Caldero de la Abundancia para buscar 2 Oros en tu Mazo Castillo y ponerlos en tu mano.Carta única.",
  flavorText:
    "Nadie tendrá hambre jamás, no mientras este caldero esté en las manos correctas.",
  rules: {
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "response-play",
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
          minCount: 0,
          maxCount: 2,
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 8905,
    torSlug: "caldero_de_la_abundancia",
    catalogueName: "caldero de la abundancia",
  },
} satisfies IMyloCardEntry;
