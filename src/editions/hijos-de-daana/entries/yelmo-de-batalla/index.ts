import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "210",
  name: {
    en: "Yelmo de Batalla",
    es: "Yelmo de Batalla",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Sólo puede ser portada por Vincegeratorix. Su portador gana 2 a la fuerza,",
  flavorText:
    "Muy bien casco elegante, ¿tus hombres estarán listos para la batalla? Dijo Vincegeratorix luego se fue sonriendo, seguro de la victoria.",
  rules: {
    equipGate: {
      lineage: "none",
      cardNameKey: "vincegeratorix",
    },
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9067,
    torSlug: "yelmo_de_batalla",
    catalogueName: "yelmo de batalla",
  },
} satisfies IMyloCardEntry;
