import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Coliseo",
    es: "Coliseo",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras tengas Coliseo en juego, en respuesta a declarar tu ataque, puedes robar una carta por cada Aliado atacante.",
  flavorText: "Al pueblo, pan y circo, ¿entendiste?.",
  behavior: [
    {
      trigger: "start-of-combat",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 0,
          fromZones: "castle",
          dynamicAmount: "total-attacker-count",
        },
      ],
      optional: 1,
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Attack"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 8832,
    torSlug: "coliseo",
    catalogueName: "coliseo",
  },
} satisfies IMyloCardEntry;
