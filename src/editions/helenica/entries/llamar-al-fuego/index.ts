import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "133",
  name: {
    en: "Llamar al Fuego",
    es: "Llamar al Fuego",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Busca un Talismán en tu Cementerio y ponlo en tu mano.",
  flavorText: "Vengan tormentas de fuego, obedezcan el llamado de mi furia.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
            zones: ["Graveyard"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1645,
    torSlug: "llamar-al-fuego",
    catalogueName: "llamar al fuego",
  },
} satisfies IMyloCardEntry;
