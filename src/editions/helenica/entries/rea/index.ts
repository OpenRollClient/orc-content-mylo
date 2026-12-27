import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Rea",
    es: "Rea",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 6,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, busca un Aliado de raza Olímpico o raza Titán en tu Zona de Destierro y ponlo en tu Línea de Defensa sin pagar su coste.",
  flavorText:
    "La madre de los dioses protegió a sus hijos, pero no puede negar su naturaleza titánica.",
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
            zones: ["Banished"],
            kindFlags: ["Ally"],
            lineageFlags: ["Olympian", "Titan"],
          },
          fromZones: ["Banished"],
          toZone: "defense",
          placement: "free-play",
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
    recordId: 1542,
    torSlug: "rea",
    catalogueName: "rea",
  },
} satisfies IMyloCardEntry;
