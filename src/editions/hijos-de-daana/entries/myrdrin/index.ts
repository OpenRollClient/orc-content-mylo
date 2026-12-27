import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Myrdrin",
    es: "Myrdrin",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Myrdrin sea destruido, puedes pagar 3 de Oro para salvarlo.",
  flavorText:
    "¿Será aquel que hemos esperado? ¿Aquél que domine todas las artes y todas las esferas? Por ahora es un alumno y debe mantenerse humilde, silencioso y protegido por el anonimato.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 3,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "destruction",
        },
      ],
      usesPerTurn: 50,
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        cardNameKey: "myrdrin",
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 8958,
    torSlug: "myrdrin",
    catalogueName: "myrdrin",
  },
} satisfies IMyloCardEntry;
