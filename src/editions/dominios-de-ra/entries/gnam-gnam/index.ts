import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Gnam-Gnam",
    es: "Gnam-Gnam",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye uno de tus Aliados para Anular una carta oponente que no sea Oro que tenga un coste e igual o inferior al coste del Aliado destruido.",
  flavorText:
    "Sí, querida reina, somos los asesinos. Probaremos tu carne, probaremos tu poder, tu riqueza. Seremos amos de tu alma...¡ja, ja, ja... Somos el miedo encarnado!.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            minPendingCost: 1,
          },
          asCost: 1,
        },
        {
          kind: "counter-play",
          amount: 1,
          requireDestroyed: 1,
        },
      ],
      responseTriggers: ["card-play"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["AnyNonGold"],
      },
    },
  ],
  source: {
    recordId: 1873,
    torSlug: "gnam-gnam",
    catalogueName: "gnam-gnam",
  },
} satisfies IMyloCardEntry;
