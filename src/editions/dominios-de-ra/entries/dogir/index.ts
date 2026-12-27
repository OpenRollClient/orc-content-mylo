import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "174",
  name: {
    en: "Dogir",
    es: "Dogir",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Dogir salga del juego, puedes buscar un Aliado de raza Eterno en tu Mazo Castillo y ponerlo en tu Mano.",
  flavorText:
    "Adoradores de los dioses perdidos viven bajo las aguas del Nilo, como extraños hombres lobos. Son feroces defensores de los templos y grandes protectores del estado.",
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "eternal",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1922,
    torSlug: "dogir",
    catalogueName: "dogir",
  },
} satisfies IMyloCardEntry;
