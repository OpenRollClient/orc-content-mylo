import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "211",
  name: {
    en: "Sandalias de Hermes",
    es: "Sandalias de Hermes",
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
    "El portador de Sandalias de Hermes puede atacar el turno en que entra en juego, y pierde 1 a la fuerza.",
  flavorText: "Volar no es imposible, si se tienen estas mágicas sandalias.",
  rules: {
    protectionFlags: ["BearerAttackOnEntry"],
    forceModifiers: [
      {
        condition: "bearer",
        amount: -1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1723,
    torSlug: "sandalias-de-hermes",
    catalogueName: "sandalias de hermes",
  },
} satisfies IMyloCardEntry;
