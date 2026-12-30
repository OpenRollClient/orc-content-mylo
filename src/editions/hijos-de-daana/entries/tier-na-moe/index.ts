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
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Daana Anniversary. Recover one destroyed friendly Ally to the Castle per turn."],
  abilityTextEs:
    "Mientras Tier-na-moe esté en juego, en respuesta a que uno de tus Aliados sean destruidos, puedes ponerlo bajo Tier-na-moe. Máximo 3 Aliados.(",
  flavorText:
    "La tierra del corazón viviente, en ella siempre has de encontrar refugio y consuelo.",
  behavior: [
    {
      trigger: "other-destroyed",
      optional: 1,
      usesPerTurn: 1,
      goldCost: 0,
      triggerFilter: { side: "own", kindFlags: ["Ally"] },
      operations: [
        {
          kind: "move-card",
          amount: 1,
          binding: "event-card",
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Graveyard"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8925,
    torSlug: "tier_-_na_-_moe",
    catalogueName: "tier-na-moe",
  },
} satisfies IMyloCardEntry;
