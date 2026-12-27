import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Dama Blanca",
    es: "Dama Blanca",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Dama Blanca es destruida, puedes poner todas las cartas de tu Zona de Destierro en tu Cementerio.",
  flavorText:
    "Tuyo es un mensaje de muerte y destrucción, pero también de cambio y poder.",
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Banished"],
          },
          fromZones: ["Banished"],
          toZone: "graveyard",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8941,
    torSlug: "dama_blanca",
    catalogueName: "dama blanca",
  },
} satisfies IMyloCardEntry;
