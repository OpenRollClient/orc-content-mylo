import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "335",
  name: {
    en: "Hechiceros del Caos",
    es: "Hechiceros del Caos",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Hechiceros del Caos esté en juego, jugar Aliados de Raza Sombra cuesta 1 oro menos.",
  flavorText:
    "Los hijos de la Serpiente Negra se levantan como una peste, extinguiendo cualquier vestigio de esperanza.",
  rules: {
    costModifiers: [
      {
        side: "any",
        kindFlags: ["Ally"],
        lineage: "shadow",
        amount: -1,
        minCost: 1,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9192,
    torSlug: "hechiceros_del_caos",
    catalogueName: "hechiceros del caos",
  },
} satisfies IMyloCardEntry;
