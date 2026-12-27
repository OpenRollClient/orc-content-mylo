import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "357",
  name: {
    en: "Qsar Ibrim",
    es: "Qsar Ibrim",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir Qsar Ibrim para poner una carta de tu Cementerio en tu Mano.",
  flavorText:
    "Un pequeño fuerte ha detenido a mil enemigos, las hormigas son poderosas contra elefante, si éstas se transforman en un solo ser.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          toZone: "hand",
          minCount: 1,
          maxCount: 1,
        },
      ],
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      optional: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 9344,
    torSlug: "qsar_ibrim",
    catalogueName: "qsar ibrim",
  },
} satisfies IMyloCardEntry;
