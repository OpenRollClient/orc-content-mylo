import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Tier-Na-Moe",
    es: "Tier-Na-Moe",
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
    "Mientras Tier-na-moe esté en juego, en respuesta a que uno de tus Aliados sean destruidos, puedes ponerlo bajo Tier-na-moe. Máximo 3 Aliados.(",
  flavorText:
    "La tierra del corazón viviente, en ella siempre has de encontrar refugio y consuelo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "store-card",
          amount: 1,
          binding: "pending-card",
          storageLimit: 3,
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 8925,
    torSlug: "tier_-_na_-_moe",
    catalogueName: "tier-na-moe",
  },
} satisfies IMyloCardEntry;
