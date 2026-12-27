import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "001",
  name: {
    en: "King Arthur Pendragon",
    es: "Rey Arturo Pendragón",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: ["Errante"],
  abilityFamilies: [
    "uniqueness",
    "modify-force",
    "mill",
    "discard",
    "protection",
  ],
  abilityNotes: [
    "Limit the controller to one Arthur in play.",
    "While Arthur is in play, Knights you control gain 1 Force.",
    "In each regroup phase while he remains in play, mill 2 from the opponent's Castle.",
    "In response to Arthur being destroyed, the controller can discard 2 to prevent that destruction.",
  ],
  abilityTextEs:
    "Solo puedes tener en juego a un Rey Arturo Pendragón. Mientras esté en juego, tus Caballeros ganan + 1 a la fuerza y tu oponente bota 2 cartas en cada fase de agrupación. En respuesta a que sea destruido, puedes descartar 2 para salvarlo.",
  flavorText:
    "Un rey, una espada, una corona y el destino de la humanidad sobre sus hombros.",
  rules: {
    flags: ["Errante"],
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 1,
        lineage: "knight",
      },
    ],
  },
  behavior: [
    {
      trigger: "regroup",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 2,
        },
      ],
      optional: 1,
      responseTriggers: ["destruction"],
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1277,
    torSlug: "rey-arturo-pendragon",
    catalogueName: "rey arturo pendragon",
    unityArtworkId: 401,
  },
} satisfies IMyloCardEntry;
