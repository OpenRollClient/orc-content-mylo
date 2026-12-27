import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "300",
  name: {
    en: "Asto Vidatu",
    es: "Asto Vidatu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque oponente, puedes barajar a Asto Vidatu para cancelarlo, tu oponente destruye uno de sus Aliados que haya atacado.",
  flavorText:
    "Soy la muerte final hermano mío, nadie escapa. He viajado desde la hermosa Persia con un solo objetivo, barrer con la sombra de los mediocres.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: ["RequiresAttacking"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          opponentChooses: 1,
          maxCount: 1,
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "opposing",
      },
      activationCosts: [
        {
          kind: "shuffle-self-into-castle",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9287,
    torSlug: "asto_vidatu",
    catalogueName: "asto vidatu",
  },
} satisfies IMyloCardEntry;
