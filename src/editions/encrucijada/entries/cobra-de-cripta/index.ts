import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "264",
  name: {
    en: "Cobra de Cripta",
    es: "Cobra de Cripta",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Prevén que una de tus cartas salga del juego.",
  flavorText:
    "Ella guarda el recuerdo de nuestros ancestros: Persa, Griegos y Romanos querrán lo que fue de los hijos del Ken.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
        },
      ],
      responseTriggers: ["destruction", "banish", "leave-play", "shuffle"],
      triggerFilter: {
        side: "own",
      },
    },
  ],
  source: {
    recordId: 9251,
    torSlug: "cobra_de_cripta",
    catalogueName: "cobra de cripta",
  },
} satisfies IMyloCardEntry;
