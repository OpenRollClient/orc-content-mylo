import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Lanza de la Victoria",
    es: "Lanza de la Victoria",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Lanza de la Victoria gana 3 a la fuerza. En respuesta a bajar un Oro, puedes cambiar el Aliado portador de Lanza de la Victoria.",
  flavorText: "El arma más poderosa de Irlanda, todos querrán tener su poder.",
  rules: {
    forceModifiers: [
      {
        amount: 3,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "own-play",
      goldCost: 0,
      operations: [
        {
          kind: "transfer-weapon",
          amount: 1,
          optional: 1,
        },
      ],
      triggerFilter: {
        kindFlags: ["Gold"],
      },
    },
  ],
  source: {
    recordId: 8918,
    torSlug: "lanza_de_la_victoria",
    catalogueName: "lanza de la victoria",
  },
} satisfies IMyloCardEntry;
