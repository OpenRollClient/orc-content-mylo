import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Claymore",
    es: "Claymore",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si su portador hace daño, puedes subir dos cartas en juego de tu oponente a su mano. Esta habilidad no afecta a los oros.",
  flavorText:
    "La espada más noble, capaz de hacer justicia y proteger a los débiles, ¿serás digno joven caballero?.",
  behavior: [
    {
      trigger: "bearer-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            kindFlags: ["AnyNonGold"],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
          minCount: 2,
          maxCount: 2,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8733,
    torSlug: "claymore",
    catalogueName: "claymore",
  },
} satisfies IMyloCardEntry;
