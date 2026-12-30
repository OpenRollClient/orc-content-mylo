import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Cuna de Hadas",
    es: "Cuna de Hadas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search"],
  abilityNotes: ["Daana Anniversary. Three Gold. Search for an Ally and take it into hand."],
  abilityTextEs: "Busca un Aliado en tu Mazo Castillo y ponlo en tu Mano.",
  flavorText: "La belleza es creada por una esmeralda escondida en el centro de la Tierra.",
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
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 8972,
    torSlug: "cuna_de_hadas",
    catalogueName: "cuna de hadas",
  },
} satisfies IMyloCardEntry;
