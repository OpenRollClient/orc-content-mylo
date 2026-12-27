import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "049",
  name: {
    en: "Qadesh",
    es: "Qadesh",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye todos los Aliados en juego. Tu oponente puede pagar 5 Oros para anular esta carta.",
  flavorText:
    "La batalla más cruenta del mundo antiguo, más de mil muertos en un campo desolado, el llanto de los dioses, egipcios e hititas, se escuchó por toda la tierra.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "opponent-choice",
          amount: 0,
          punisherCost: {
            kind: "gold",
            amount: 5,
          },
          acceptOperations: [],
          fallbackOperations: [
            {
              kind: "destroy",
              amount: 0,
              target: {
                side: "any",
                area: "all",
                lineage: "none",
                flags: [],
              },
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1797,
    torSlug: "qadesh",
    catalogueName: "qadesh",
  },
} satisfies IMyloCardEntry;
