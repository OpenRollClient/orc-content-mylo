import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Gitanos",
    es: "Gitanos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Busca una carta en tu Mazo Castillo y pónla en tu mano.",
  flavorText:
    "Valientes hijos del sol recorren el desierto en búsqueda de un país sobre las nubes.",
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
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 8742,
    torSlug: "gitanos",
    catalogueName: "gitanos",
  },
} satisfies IMyloCardEntry;
