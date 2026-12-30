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
  abilityFamilies: ["banish", "search", "uniqueness"],
  abilityNotes: ["Daana Anniversary. Vigil only. Banish an Ally in hand to search for two Gold."],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados sea destruido, juega Caldero de la Abundancia para buscar 2 Oros en tu Mazo Castillo y ponerlos en tu mano.Carta única.",
  flavorText: "Nadie tendrá hambre jamás, no mientras este caldero esté en las manos correctas.",
  rules: { flags: ["Unique", "VigilOnly"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          asCost: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            zones: ["Hand"],
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "search-zone",
          amount: 2,
          minCount: 2,
          maxCount: 2,
          fromZones: ["Castle"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8905,
    torSlug: "caldero_de_la_abundancia",
    catalogueName: "caldero de la abundancia",
  },
} satisfies IMyloCardEntry;
