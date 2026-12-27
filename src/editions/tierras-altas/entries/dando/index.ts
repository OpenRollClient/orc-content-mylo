import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "288",
  name: {
    en: "Dando",
    es: "Dando",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Dando sea destruido, puedes buscar 1 Aliado en tu Cementerio y ponerlo en tu Mano.",
  flavorText:
    "Se dice que un monje corrupto se ha levantado en las tierras bajas de Escocia, ha soltado sus oscuros canes para que hagan su oscura tarea, el terror se ha posado sobre nuestro suelo.",
  behavior: [
    {
      trigger: "destroyed",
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
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9145,
    torSlug: "dando",
    catalogueName: "dando",
  },
} satisfies IMyloCardEntry;
