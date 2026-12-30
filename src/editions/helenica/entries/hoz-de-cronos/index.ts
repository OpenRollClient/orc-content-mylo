import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Hoz de Cronos",
    es: "Hoz de Cronos",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["uniqueness", "destroy", "weapon-attachment"],
  abilityNotes: [
    "One in play per player. Equip at five Force or higher. Destroy one non-Gold per Vigil.",
  ],
  abilityTextEs:
    "La Hoz de Cronos sólo puede ser portada por Cronos. En tu Fase de Vigilia, sólo una vez por turno, puedes destruir una carta en juego que no sea un oro.",
  flavorText: "Capaz de herir a Urano, destrozar el cielo y el universo de un solo golpe.",
  rules: { flags: ["Errante"], equipGate: { lineage: "none", minForce: 5 } },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: { side: "any", area: "single", lineage: "none", flags: ["AnyNonGold"] },
        },
      ],
    },
  ],
  source: {
    recordId: 1574,
    torSlug: "hoz-de-cronos",
    catalogueName: "hoz de cronos",
  },
} satisfies IMyloCardEntry;
