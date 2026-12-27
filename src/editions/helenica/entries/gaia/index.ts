import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "001",
  name: {
    en: "Gaia",
    es: "Gaia",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes buscar un Aliado en tu Mazo Castillo y ponerlo en tu mano.",
  flavorText: "Madre de la Creación, no olvides cantar mis penas.",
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
    recordId: 1513,
    torSlug: "gaia",
    catalogueName: "gaia",
  },
} satisfies IMyloCardEntry;
