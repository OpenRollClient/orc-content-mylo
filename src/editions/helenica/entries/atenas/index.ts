import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Atenas",
    es: "Atenas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 2 de oro para buscar una carta en tu Mazo Castillo y ponerla en tu mano.",
  flavorText:
    "La ciudad de la iluminación, cuna del pensamiento de occidente, madre de nuestra civilización.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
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
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1582,
    torSlug: "atenas",
    catalogueName: "atenas",
  },
} satisfies IMyloCardEntry;
