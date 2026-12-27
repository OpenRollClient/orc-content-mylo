import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "224",
  name: {
    en: "La Iliada",
    es: "La Iliada",
  },
  kind: "gold",
  lineage: "none",
  rarity: "royal",
  cost: 0,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Una vez por turno, puedes botar la carta superior de tu Mazo Castillo para que hasta el final del turno uno de tus Aliados de raza Titán gane 2 a la fuerza.",
  flavorText:
    "Guerras incendiaron este mundo, lo tiñeron de rojo, para luego ser parte de la mejor historia de todos los tiempos.",
  goldValue: 1,
  rules: {
    flags: ["ActiveGold"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "titan",
            flags: [],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "mill-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1736,
    torSlug: "la-iliada",
    catalogueName: "la iliada",
  },
} satisfies IMyloCardEntry;
