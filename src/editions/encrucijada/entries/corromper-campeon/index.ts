import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "312",
  name: {
    en: "Corromper Campeon",
    es: "Corromper Campeon",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la declaración de ataque oponente, puedes tomar el Aliado de mayor fuerza oponente y barajarlo en el Mazo Castillo oponente.",
  flavorText:
    "Tu alma me pertenece campeón, ahora trabaja para mí. Soy el dios de la decepción, has llegado por tu propia voluntad a mi reino, nadie te ha obligado a rendirte.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["HighestForce"],
          },
          fromZones: ["InPlay"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 9299,
    torSlug: "corromper_campeon",
    catalogueName: "corromper campeon",
  },
} satisfies IMyloCardEntry;
