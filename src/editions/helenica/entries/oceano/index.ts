import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "033",
  name: {
    en: "Oceano",
    es: "Oceano",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 5,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si no hay Aliados de raza Olímpico en juego, Océano duplica su fuerza.",
  flavorText:
    "Suyos fueron los mares y las aguas antes de la llegada de los dioses.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "own",
        selfOnly: 1,
        forceMultiplier: 2,
        condition: {
          kind: "max-zone-count",
          side: "any",
          zones: ["Attack", "Defense"],
          lineage: "olympian",
          count: 0,
        },
      },
    ],
  },
  source: {
    recordId: 1545,
    torSlug: "oceano",
    catalogueName: "oceano",
  },
} satisfies IMyloCardEntry;
