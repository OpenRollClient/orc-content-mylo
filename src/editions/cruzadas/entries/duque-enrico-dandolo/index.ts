import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Duque Enrico Dandolo",
    es: "Duque Enrico Dandolo",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente juegue un Talismán, destierra a Duque Enrico Dandolo para anular a ese Talismán.",
  flavorText:
    "Ciego, viejo e implacable, su única intención: la destrucción del imperio Bizantino.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "counter-play",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["Defense", "Attack"],
          kindFlags: ["Ally"],
          lineage: "knight",
        },
      ],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Talisman"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 8755,
    torSlug: "duque_enrico_dandolo",
    catalogueName: "duque enrico dandolo",
  },
} satisfies IMyloCardEntry;
