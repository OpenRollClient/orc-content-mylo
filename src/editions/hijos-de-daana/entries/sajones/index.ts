import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Sajones",
    es: "Sajones",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Busca un Oro sin habilidad en tu Mazo Castillo, y ponlo en juego.",
  flavorText:
    "Los sajones llegaron de la tierra oscura, más allá del gran mar.",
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
            flags: ["IncludeGold", "BlankGoldOnly"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Castle"],
          toZone: "reserve",
          placement: "free-play",
        },
      ],
    },
  ],
  source: {
    recordId: 8981,
    torSlug: "sajones",
    catalogueName: "sajones",
  },
} satisfies IMyloCardEntry;
