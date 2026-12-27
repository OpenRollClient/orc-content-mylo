import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Demeter",
    es: "Demeter",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a cualquier fase del juego, puedes desterrar a Deméter para saltarla.",
  flavorText:
    "Las estaciones dependen de ella, su tristeza es el invierno, su alegría, primavera.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "skip-phase",
          amount: 1,
        },
      ],
      responseTriggers: [
        "before-regroup",
        "vigil-phase",
        "attack-declaration",
        "attack-ready",
        "before-talisman-war",
        "damage-assignment",
        "final-phase",
      ],
      triggerFilter: {
        side: "any",
      },
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1597,
    torSlug: "demeter",
    catalogueName: "demeter",
  },
} satisfies IMyloCardEntry;
