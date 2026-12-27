import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Tier-Fo-Tonn",
    es: "Tier-Fo-Tonn",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente juegue un Talismán, puedes pagar 4 de Oro para anularlo.",
  flavorText:
    "La tierra del frío y la aventura eterna, si te guía un sabio, por supuesto.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 4,
      operations: [
        {
          kind: "counter-play",
          amount: 0,
        },
      ],
      usesPerTurn: 50,
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Talisman"],
      },
      responseTriggers: ["card-play"],
    },
  ],
  source: {
    recordId: 8927,
    torSlug: "tier_-_fo_-_tonn",
    catalogueName: "tier-fo-tonn",
  },
} satisfies IMyloCardEntry;
