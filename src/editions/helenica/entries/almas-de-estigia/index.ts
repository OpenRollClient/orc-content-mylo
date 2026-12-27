import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "049",
  name: {
    en: "Almas de Estigia",
    es: "Almas de Estigia",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados salga del juego, barájalo en tu Mazo Castillo.",
  flavorText:
    "Perdidas almas cantan sus penas, la muerte guarda a los suyos como una madre a sus hijos.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      responseTriggers: ["destruction", "banish", "leave-play", "shuffle"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 1561,
    torSlug: "almas-de-estigia",
    catalogueName: "almas de estigia",
  },
} satisfies IMyloCardEntry;
