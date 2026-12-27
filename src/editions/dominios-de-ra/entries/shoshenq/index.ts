import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Shoshenq",
    es: "Shoshenq",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 2 Oros para buscar en tu Mazo Castillo una carta de Aliado de coste 3 o menos y ponerlo en tu Mano.",
  flavorText:
    "Príncipe de príncipes. El alma de una mariposa es tan importante como la del mismo Horus. Y la de un príncipe es tan importante como la del mismo pueblo.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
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
            maxCost: 3,
          },
          fromZones: ["Castle"],
          toZone: "hand",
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
    recordId: 1847,
    torSlug: "shoshenq",
    catalogueName: "shoshenq",
  },
} satisfies IMyloCardEntry;
