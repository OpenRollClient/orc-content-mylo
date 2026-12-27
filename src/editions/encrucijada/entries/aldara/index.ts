import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "289",
  name: {
    en: "Aldara",
    es: "Aldara",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes desterrar a Aldara para buscar 2 Talismanes en el Mazo Castillo oponente y desterrarlos.",
  flavorText:
    "He consumido los poderes de muchos libros sagrados, desde Esparta hasta Chipre, desde el cruel mundo de Nubia, hasta la gentil Alejandría. No habrá quién se compare a mi poder: soy la descendiente del viejo oráculo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Castle"],
          toZone: "banished",
          minCount: 0,
          maxCount: 2,
          optional: 1,
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9276,
    torSlug: "aldara",
    catalogueName: "aldara",
  },
} satisfies IMyloCardEntry;
