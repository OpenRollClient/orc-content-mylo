import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "242",
  name: {
    en: "Math",
    es: "Math",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes tomar un Aliado de coste 2 o menos de tu Zona le Destierro y ponerlo en juego sin pagar su coste.",
  flavorText:
    "Soy el padre de los druidas, pequeña hermana, ven conmigo, te enseñaré aquello que se creía perdido.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Banished"],
            kindFlags: ["Ally"],
            maxCost: 2,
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
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Banished"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9099,
    torSlug: "math",
    catalogueName: "math",
  },
} satisfies IMyloCardEntry;
