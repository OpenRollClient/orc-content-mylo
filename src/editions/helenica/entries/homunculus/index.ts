import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "190",
  name: {
    en: "Homunculus",
    es: "Homunculus",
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
    "Busca en el Cementerio oponente 2 cartas y luego destiérralas.",
  flavorText:
    "Creación de sacerdotes y hechiceros, resulta muy práctico como espía y mensajero.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          minCount: 2,
          maxCount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1702,
    torSlug: "homunculus",
    catalogueName: "homunculus",
  },
} satisfies IMyloCardEntry;
