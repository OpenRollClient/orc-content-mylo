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
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Driadas entra en juego, puedes tomar un Aliado de Raza Desafiante de tu Cementerio y barajarlo en tu Mazo Castillo.",
  flavorText:
    "Damas hermosas cuidan los bosques, son como la lluvia en primavera, dadoras de vida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "challenger",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          optional: 1,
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
