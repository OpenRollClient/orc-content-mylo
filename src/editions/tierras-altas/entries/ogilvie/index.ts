import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "297",
  name: {
    en: "Ogilvie",
    es: "Ogilvie",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Ogilvie es declarado atacante junto a Angus Og, gana 4 a la fuerza.",
  flavorText:
    "De lo alto soy hijo, y mi destino no es otro que el de los reyes. Combate conmigo hermano, seremos forjadores de un nuevo destino.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 4,
          duration: "turn",
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Attack"],
        side: "own",
        cardNameKey: "angus-og",
      },
    },
  ],
  source: {
    recordId: 9154,
    torSlug: "ogilvie",
    catalogueName: "ogilvie",
  },
} satisfies IMyloCardEntry;
