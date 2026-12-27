import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "158",
  name: {
    en: "Hilas",
    es: "Hilas",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Hilas entra en juego, puedes buscar Las Musas en tu Mazo Castillo y ponerlo en tu mano.",
  flavorText:
    "El hermoso héroe se ha ganado muchos corazones, entre ellos, el de Las Musas.",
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
            zones: ["Castle"],
            kindFlags: ["Ally"],
            cardNameKey: "las-musas",
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1670,
    torSlug: "hilas",
    catalogueName: "hilas",
  },
} satisfies IMyloCardEntry;
