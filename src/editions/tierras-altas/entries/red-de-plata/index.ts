import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "312",
  name: {
    en: "Red de Plata",
    es: "Red de Plata",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Red de Plata para anular un Aliado que esté entrando en juego.",
  flavorText:
    "La red de la diosa lunar atrapa sueños y promesas de un futuro impredecible.",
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
      triggerFilter: {
        kindFlags: ["Ally"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 9169,
    torSlug: "red_de_plata",
    catalogueName: "red de plata",
  },
} satisfies IMyloCardEntry;
