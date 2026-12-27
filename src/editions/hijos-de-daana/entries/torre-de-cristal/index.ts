import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "216",
  name: {
    en: "Torre de Cristal",
    es: "Torre de Cristal",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Torre de Cristal esté en juego, el coste de tus Aliados de raza Olímpico se reduce en 1.",
  flavorText:
    "La torre cae en el olvido, viejos señores derraman tiernas lágrimas de dolor, nuevos dioses han surgido.",
  rules: {
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "olympian",
        amount: -1,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9073,
    torSlug: "torre_de_cristal",
    catalogueName: "torre de cristal",
  },
} satisfies IMyloCardEntry;
