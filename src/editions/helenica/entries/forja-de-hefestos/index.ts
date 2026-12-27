import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "130",
  name: {
    en: "Forja de Hefestos",
    es: "Forja de Hefestos",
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
    "Puedes buscar un arma en tu Mazo Castillo o Cementerio y ponerla en tu mano.",
  flavorText:
    "De aquí nació el material más poderoso de este mundo… ¿serás el indicado para recibirlo?.",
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
            flags: [],
            zones: ["Castle", "Graveyard"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle", "Graveyard"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1642,
    torSlug: "forja-de-hefestos",
    catalogueName: "forja de hefestos",
  },
} satisfies IMyloCardEntry;
