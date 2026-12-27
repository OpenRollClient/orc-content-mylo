import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "141",
  name: {
    en: "Templo de Apolo",
    es: "Templo de Apolo",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Olímpico sea destruido, puedes pagar 3 de oro para salvarlo.",
  flavorText:
    "El templo honra la belleza y el porte del joven dios del Olimpo, pero también es el alma de una nación,",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 3,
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
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "olympian",
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1653,
    torSlug: "templo-de-apolo",
    catalogueName: "templo de apolo",
  },
} satisfies IMyloCardEntry;
