import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Equidna",
    es: "Equidna",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes buscar en tu Mazo Castillo un Aliado de raza Titán de fuerza 2 o menor y ponerlo en tu mano.",
  flavorText:
    "La madre de los monstruos, señora de relatos oscuros y siniestros.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          maxTargetForce: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "titan",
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
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1623,
    torSlug: "equidna",
    catalogueName: "equidna",
  },
} satisfies IMyloCardEntry;
