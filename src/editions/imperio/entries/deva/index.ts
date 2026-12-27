import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Deva",
    es: "Deva",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Deva no puede ser declarado atacante. En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 2 Oros para subir un Aliado oponente a su mano.",
  flavorText:
    "Un coro de criaturas celestiales protege a los dioses positivos, ¿serás digno de cruzar su guardia?.",
  rules: {
    flags: ["BlockOnly"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "hand",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8812,
    torSlug: "deva",
    catalogueName: "deva",
  },
} satisfies IMyloCardEntry;
