import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "304",
  name: {
    en: "Crear Necrofagos",
    es: "Crear Necrofagos",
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
    "En respuesta a que uno de tus Aliados sea destruido, puedes jugar Crear Necrófagos y botar 2 cartas para salvarlo.",
  flavorText: "Levántate caído, tu fuerza me ha de servir mucho…otra vez.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "mill-self",
          amount: 2,
        },
      ],
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 9161,
    torSlug: "crear_necrofagos",
    catalogueName: "crear necrofagos",
  },
} satisfies IMyloCardEntry;
