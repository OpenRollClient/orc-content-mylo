import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Acero",
    es: "Acero",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tienes a Seth en juego, Acero gana 2 a la fuerza por cada Aliado oponente de fuerza 3 o más.",
  flavorText:
    "Soy un asesino, Es cierto, no lo negaré. Pero no puedes obviar mi existencia, ¿o serás tú quien saque al corrupto monarca cuando llegue el turno?",
  behavior: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-per-opposing-ally",
        amount: 2,
        lineage: "none",
        conditionGate: {
          kind: "controls-named-card",
          cardNameKey: "seth",
          side: "own",
        },
        minForce: 3,
      },
    ],
  },
  source: {
    recordId: 1855,
    torSlug: "acero",
    catalogueName: "acero",
  },
} satisfies IMyloCardEntry;
