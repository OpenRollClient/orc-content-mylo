import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Four Strong Winds",
    es: "Cuatro Fuertes Vientos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: [
    "In response to an attack, destroy the opposing Ally with the highest Force.",
    "The source leaves ties unspecified.",
  ],
  abilityTextEs:
    "En respuesta a un ataque, es destruido el Aliado oponente de mayor fuerza.",
  flavorText:
    "El mago que conoce el viento puede detener al más fiero caballero, eso si mantiene la distancia.",
  rules: {
    flags: ["BattleOnly", "Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["HighestForce"],
          },
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 1391,
    torSlug: "cuatro-fuertes-vientos",
    catalogueName: "cuatro fuertes vientos",
    unityArtworkId: 515,
  },
} satisfies IMyloCardEntry;
