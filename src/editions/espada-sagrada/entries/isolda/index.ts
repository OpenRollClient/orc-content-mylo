import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Isolde",
    es: "Isolda",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["banish", "protection"],
  abilityNotes: [
    "In response to destruction of your Knight, optionally banish Isolda to save that Knight.",
  ],
  abilityTextEs:
    "En respuesta a la destrucción de uno de tus Caballeros, puedes desterrar a Isolda para salvarlo.",
  flavorText:
    "En el campo de batalla, ella conoce como sanar cada herida. Y aliviar a cada moribundo. Una Dama libre, que ha decidido hacer el bien.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
          lineage: "knight",
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "knight",
      },
      responseTriggers: ["destruction"],
    },
  ],
  source: {
    recordId: 1354,
    torSlug: "isolda",
    catalogueName: "isolda",
    unityArtworkId: 478,
  },
} satisfies IMyloCardEntry;
