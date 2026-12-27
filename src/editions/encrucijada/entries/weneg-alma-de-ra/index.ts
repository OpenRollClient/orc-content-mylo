import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "343",
  name: {
    en: "Weneg Alma de Ra",
    es: "Weneg Alma de Ra",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente bote cartas por Daño Directo, destruye Weneg Alma de Ra para que tu oponente bote 2 cartas.",
  flavorText:
    "El caos muere cuando abro mi corazón a la eternidad, soy el poderoso hijo de Ra y nada escapa a mi lanza.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      responseTriggers: ["direct-damage"],
      triggerFilter: {
        side: "opposing",
      },
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9330,
    torSlug: "weneg_alma_de_ra",
    catalogueName: "weneg alma de ra",
  },
} satisfies IMyloCardEntry;
