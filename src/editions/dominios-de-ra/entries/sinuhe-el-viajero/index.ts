import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Sinuhe el Viajero",
    es: "Sinuhe el Viajero",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Sinuhé el Viajero salga del juego, puedes buscar una carta de Oro en tu Mazo Castillo y ponerla en tu Mano.",
  flavorText:
    "Soy el paisaje que me rodea, mis tristezas y recuerdos son nada, la vida es mucho más grande que mi existencia.",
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
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Castle"],
            kindFlags: ["Gold"],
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
    recordId: 1917,
    torSlug: "sinuhe-el-viajero",
    catalogueName: "sinuhe el viajero",
  },
} satisfies IMyloCardEntry;
