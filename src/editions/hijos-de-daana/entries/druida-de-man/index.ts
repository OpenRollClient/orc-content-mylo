import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Druida de Man",
    es: "Druida de Man",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a pasar daño a tu Mazo Castillo, puedes destruir Druida de Man para reducir el daño a 0.",
  flavorText:
    "Proteger la isla sagrada es su misión, aunque para esto tenga que destruir su alma y su cuerpo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "castle-damage",
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      responseTriggers: ["castle-damage"],
    },
  ],
  source: {
    recordId: 8959,
    torSlug: "druida_de_man",
    catalogueName: "druida de man",
  },
} satisfies IMyloCardEntry;
