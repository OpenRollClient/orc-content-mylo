import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Medicina de Hipocrates",
    es: "Medicina de Hipocrates",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Durante el resto del juego, puedes volver a jugar con tu Cementerio y con tu Zona de Destierro.",
  flavorText:
    "Su escuela salvará muchas vidas, pero en la edad oscura muchos conocimientos se perderan.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "own",
            restoreZones: ["Graveyard", "Banished"],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 1634,
    torSlug: "medicina-de-hipocrates",
    catalogueName: "medicina de hipocrates",
  },
} satisfies IMyloCardEntry;
