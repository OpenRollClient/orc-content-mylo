import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Hacha Sagrada",
    es: "Hacha Sagrada",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Hacha Sagrada gana 1 a la fuerza. Si el portador es de raza Faraón, gana 1 a la fuerza por cada otro Aliado que tengas en juego.",
  flavorText:
    "La poderosa hoja que protege a los faraones, se dice que los dioses regalaron esta hacha a los jóvenes señores del nilo.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer",
        lineage: "none",
      },
      {
        amount: 1,
        condition: "bearer-per-other-own-ally",
        lineage: "none",
        conditionGate: {
          kind: "bearer-matches",
          lineage: "pharaoh",
        },
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1808,
    torSlug: "hacha-sagrada",
    catalogueName: "hacha sagrada",
  },
} satisfies IMyloCardEntry;
