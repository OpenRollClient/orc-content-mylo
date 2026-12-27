import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Abu Simbel",
    es: "Abu Simbel",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Abú Simbel esté en tu Línea de Apoyo, los Aliados en juego no pueden ser destruidos o barajados por Habilidades de Aliados oponentes.",
  flavorText:
    "El amor de un hombre puede transformarse en muchas cosas: locura, felicidad, dolor, pero algunas veces, ese amor se transforma en un legado imperecedero, alimentando un amor mucho más grande, el de la humanidad.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["Ally"],
        resistOpposingAllyRemoval: 1,
      },
    ],
  },
  source: {
    recordId: 1816,
    torSlug: "abu-simbel",
    catalogueName: "abu simbel",
  },
} satisfies IMyloCardEntry;
