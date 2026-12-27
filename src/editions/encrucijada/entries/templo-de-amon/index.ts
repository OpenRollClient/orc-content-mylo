import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "313",
  name: {
    en: "Templo de Amon",
    es: "Templo de Amon",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes destruir Templo de Amón para buscar una carta en tu Mazo Castillo y ponerla en tu Mano.",
  flavorText:
    "Muchos templos se levantaron en Alejandría, una maniobra interesante si se quiere ganar el pueblo.",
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
            kindFlags: ["Any"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9300,
    torSlug: "templo_de_amon",
    catalogueName: "templo de amon",
  },
} satisfies IMyloCardEntry;
