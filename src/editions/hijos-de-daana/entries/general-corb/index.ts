import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "General Corb",
    es: "General Corb",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que un Aliado de raza Sombra sea destruido, sube a General Corb a tu mano para salvarlo.",
  flavorText: "El lugarteniente de Balor protegerá a su rey de cualquier mal.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "return-self-to-hand",
          amount: 1,
        },
      ],
      triggerFilter: {
        side: "any",
        kindFlags: ["Ally"],
        lineage: "shadow",
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 8883,
    torSlug: "general_corb",
    catalogueName: "general corb",
  },
} satisfies IMyloCardEntry;
