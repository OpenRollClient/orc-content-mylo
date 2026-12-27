import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Animales del Circo",
    es: "Animales del Circo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Busca un Aliado en tu Mazo Castillo y ponlo en tu mano.",
  flavorText:
    "Traídos de los cuatro rincones del mundo, serán el alma del circo.",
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
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
        },
      ],
    },
  ],
  source: {
    recordId: 8848,
    torSlug: "animales_del_circo",
    catalogueName: "animales del circo",
  },
} satisfies IMyloCardEntry;
