import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "262",
  name: {
    en: "La Traicion de Mac Alpin",
    es: "La Traicion de Mac Alpin",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados salga del juego, juega La Traición de Mac Alpin para salvarlo.",
  flavorText:
    "Una invitación a cenar, luego no hay nadie quien viva para contar lo sucedido, ¿cómo llamas eso?...Yo lo llamo poder.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
        },
      ],
      responseTriggers: ["destruction", "banish", "leave-play", "shuffle"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 9119,
    torSlug: "la_traicion_de_mac_alpin",
    catalogueName: "la traicion de mac alpin",
  },
} satisfies IMyloCardEntry;
