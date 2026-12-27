import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Espada Nubia",
    es: "Espada Nubia",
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
    "En respuesta a la Asignación de Daño destierra Espada Nubia para reducir el daño a cero.",
  flavorText:
    "Un ejército pequeño depende de tres cosas: primero, de que la madre fortuna lo favorezca, segundo, del valor de sus guerreros, por último...Del poder de una buena hoja. Si crees que miento, querido enemigo mío, trae tus legiones contra mí.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          duration: "combat",
          preventKind: "castle-damage",
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      responseTriggers: ["castle-damage"],
    },
  ],
  source: {
    recordId: 1887,
    torSlug: "espada-nubia",
    catalogueName: "espada nubia",
  },
} satisfies IMyloCardEntry;
