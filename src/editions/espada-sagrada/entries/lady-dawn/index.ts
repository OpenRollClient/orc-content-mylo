import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Lady Dawn",
    es: "Lady Dawn",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["resource-cost", "destroy", "protection"],
  abilityNotes: [
    "In response to destruction of your Knight, optionally pay 3 Gold or destroy Lady Dawn to save that Knight.",
  ],
  abilityTextEs:
    "En respuesta a que uno de tus Caballeros sea destruido, puedes pagar 3 de oro o destruir a Lady Dawn para salvarlo.",
  flavorText:
    "Su voz es la voz de los que no tienen defensa, ella cura el alma y el cuerpo de quienes tienen la gracia de contemplarla.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "gold",
              cost: {
                kind: "gold",
                amount: 3,
              },
              operations: [
                {
                  kind: "prevent-effect",
                  amount: 1,
                  preventKind: "destruction",
                },
              ],
            },
            {
              label: "destroy-self",
              cost: {
                kind: "destroy-self",
                amount: 1,
              },
              operations: [
                {
                  kind: "prevent-effect",
                  amount: 1,
                  preventKind: "destruction",
                },
              ],
            },
          ],
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "knight",
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1285,
    torSlug: "lady-dawn",
    catalogueName: "lady dawn",
    unityArtworkId: 409,
  },
} satisfies IMyloCardEntry;
