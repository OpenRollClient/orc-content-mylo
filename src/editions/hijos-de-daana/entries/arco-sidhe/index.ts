import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "212",
  name: {
    en: "Arco Sidhe",
    es: "Arco Sidhe",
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
    "El Portador de Arco Sidhe gana 1 a la fuerza. Destierra Arco Sidhe para anular un Arma que esté entrando en juego.",
  flavorText:
    "Los elfos en muy raras ocasiones pierden una presa, si estás vivo es por una buena razón.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 0,
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      triggerFilter: {
        side: "any",
        kindFlags: ["Weapon"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 9069,
    torSlug: "arco_sidhe",
    catalogueName: "arco sidhe",
  },
} satisfies IMyloCardEntry;
