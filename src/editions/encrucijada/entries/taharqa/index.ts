import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "323",
  name: {
    en: "Taharqa",
    es: "Taharqa",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes pagar 1 Oro para cambiar la fuerza de Tahara por su coste hasta la Fase Final.",
  flavorText:
    "El Faraón fue herido por los asirios, que se robaron a su familia y esposa. Pero sobrevivir no es imposible cuando los dioses están de tu lado, la venganza es un placer exclusivo de reyes y emperadores.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          duration: "turn",
          dynamicAmount: "self-cost",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9310,
    torSlug: "taharqa",
    catalogueName: "taharqa",
  },
} satisfies IMyloCardEntry;
