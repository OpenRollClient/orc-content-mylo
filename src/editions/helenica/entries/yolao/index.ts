import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Yolao",
    es: "Yolao",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Yolao sea destruido, puedes pagar 2 de oro para que permanezca en el juego.",
  flavorText: "El resucitado, para este heroe la muerte no tiene misterios.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 2,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      usesPerTurn: 10,
      optional: 1,
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1601,
    torSlug: "yolao",
    catalogueName: "yolao",
  },
} satisfies IMyloCardEntry;
