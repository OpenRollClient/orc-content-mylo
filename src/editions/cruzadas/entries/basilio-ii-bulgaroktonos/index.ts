import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Basilio II Bulgaroktonos",
    es: "Basilio II Bulgaroktonos",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 3,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Después de atacar es destruido.",
  flavorText:
    "Ciego, viejo e implacable, su única intención: la destrucción del imperio Bizantino.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 8756,
    torSlug: "basilio_ii_bulgaroktonos",
    catalogueName: "basilio ii bulgaroktonos",
  },
} satisfies IMyloCardEntry;
