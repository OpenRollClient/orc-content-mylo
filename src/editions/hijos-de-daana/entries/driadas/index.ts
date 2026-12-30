import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "148",
  name: {
    en: "Driadas",
    es: "Driadas",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: ["Daana Anniversary. At your final phase optionally recycle one Ally."],
  abilityTextEs:
    "Cuando Driadas entra en juego, puedes tomar un Aliado de Raza Desafiante de tu Cementerio y barajarlo en tu Mazo Castillo.",
  flavorText:
    "Damas hermosas cuidan los bosques, son como la lluvia en primavera, dadoras de vida.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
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
    recordId: 9005,
    torSlug: "driadas",
    catalogueName: "driadas",
  },
} satisfies IMyloCardEntry;
