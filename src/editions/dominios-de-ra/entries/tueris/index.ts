import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Tueris",
    es: "Tueris",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando entra en juego puedes tomar un Aliado de tu Zona de Destierro de coste 3 o menos y ponerlo en tu Mano.",
  flavorText:
    "Es diosa protectora de las embarazadas y su figura aparece en las camas y en los vasos para poner leche.",
  behavior: [
    {
      trigger: "enter",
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
            maxCost: 3,
          },
          fromZones: ["Banished"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1834,
    torSlug: "tueris",
    catalogueName: "tueris",
  },
} satisfies IMyloCardEntry;
