import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "213",
  name: {
    en: "Honda y Misil",
    es: "Honda y Misil",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En Respuesta a la Asignación de Daño oponente, paga 2 de Oro para que tu oponente bote 2 cartas.",
  flavorText:
    "Bueno, es cierto que no es muy honorable, pero tampoco lo es nuestro enemigo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 2,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 50,
      responseTriggers: ["castle-damage"],
    },
  ],
  source: {
    recordId: 9070,
    torSlug: "honda_y_misil",
    catalogueName: "honda y misil",
  },
} satisfies IMyloCardEntry;
