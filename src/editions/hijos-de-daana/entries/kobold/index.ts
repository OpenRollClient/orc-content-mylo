import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "167",
  name: {
    en: "Kobold",
    es: "Kobold",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 0,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para que Kobold entre en juego debes botar 3 cartas del Mazo Castillo.",
  flavorText:
    "Los sombríos esclavos de la oscuridad ahora cazan libremente: serían poderosos, si no fuera porque su olor los delata a una milla de distancia.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      activationCosts: [
        {
          kind: "mill-self",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 9024,
    torSlug: "kobold",
    catalogueName: "kobold",
  },
} satisfies IMyloCardEntry;
