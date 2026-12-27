import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Jason",
    es: "Jason",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Jason entra en juego, puedes buscar a Ulises en tu Mazo Castillo y ponerlo en tu Línea de Defensa sin pagar su coste.",
  flavorText: "La esperanza, la aventura y la fuerza tienen su rostro.",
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
            cardNameKey: "ulises",
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "free-play",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1530,
    torSlug: "jason",
    catalogueName: "jason",
  },
} satisfies IMyloCardEntry;
