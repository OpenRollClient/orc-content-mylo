import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Persefone",
    es: "Persefone",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Persefone es destruida, puedes buscar un Aliado en tu Mazo Castillo y ponerla en tu mano.",
  flavorText:
    "Raptada para ser mujer de Hades, vivirá con su oscuro marido todo el año, excepto por los meses que pasa con su madre Deméter: La Primavera.",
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
    recordId: 1674,
    torSlug: "persefone",
    catalogueName: "persefone",
  },
} satisfies IMyloCardEntry;
