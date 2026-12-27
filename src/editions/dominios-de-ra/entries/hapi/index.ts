import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "155",
  name: {
    en: "Hapi",
    es: "Hapi",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Hapi para buscar una carta de Oro en tu Mazo Castillo y ponerla en tu Mano.",
  flavorText:
    "La inundación del Nilo tiene un rostro amable, sus crecidas producen vida y le dan alas a la mía.",
  behavior: [
    {
      trigger: "activate",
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
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1903,
    torSlug: "hapi",
    catalogueName: "hapi",
  },
} satisfies IMyloCardEntry;
