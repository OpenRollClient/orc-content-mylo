import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "220",
  name: {
    en: "Santuario Familiar",
    es: "Santuario Familiar",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir Santuario Familiar para buscar un Aliado en tu Cementerio y ponerlo en tu mano.",
  flavorText:
    "Tus ancestros y tú están ligados por mucho más que la sangre, sin ellos no hay honor, sin ellos no existe el futuro.",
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
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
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
    recordId: 1732,
    torSlug: "santuario-familiar",
    catalogueName: "santuario familiar",
  },
} satisfies IMyloCardEntry;
