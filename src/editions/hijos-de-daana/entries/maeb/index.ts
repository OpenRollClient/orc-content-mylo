import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "177",
  name: {
    en: "Maeb",
    es: "Maeb",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Tótem sea destruido, puedes subir a Maeb a tu Mano para salvarlo.",
  flavorText:
    "La reina, hechicera experta aprenderá su lección a un alto costo: todos somos vulnerables.",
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
        side: "own",
        kindFlags: ["Totem"],
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 9034,
    torSlug: "maeb",
    catalogueName: "maeb",
  },
} satisfies IMyloCardEntry;
