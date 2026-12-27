import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "200",
  name: {
    en: "Estirge",
    es: "Estirge",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Busca en tu Zona de Destierro 2 cartas y colócalas en tu Cementerio.",
  flavorText:
    "Criaturas voraces habitan en la ruta de los perdidos, su alimento: el alma de los desdichados.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Banished"],
            kindFlags: ["Any"],
          },
          fromZones: ["Banished"],
          toZone: "graveyard",
          minCount: 2,
          maxCount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1712,
    torSlug: "estirge",
    catalogueName: "estirge",
  },
} satisfies IMyloCardEntry;
