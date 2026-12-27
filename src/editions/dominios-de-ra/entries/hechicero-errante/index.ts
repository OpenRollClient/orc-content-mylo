import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "178",
  name: {
    en: "Hechicero Errante",
    es: "Hechicero Errante",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes ver la carta superior de tu Mazo Castillo.",
  flavorText:
    "La verdad no está en una sola parte, he visto hermosas ciudades africanas, lo mismo en el mar muerto y más allá. Babilonia y sus secretos, la mística Siria. Todo guarda algo que enseñarme.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 1,
          fromZones: ["Castle"],
          placement: "castle-top",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1926,
    torSlug: "hechicero-errante",
    catalogueName: "hechicero errante",
  },
} satisfies IMyloCardEntry;
