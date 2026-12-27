import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Espartaco",
    es: "Espartaco",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes barajar de tu Cementerio a tu Mazo Castillo tantas cartas como fuerza tenga Espartaco.",
  flavorText:
    "La rebelión tiene su nombre, la fe su palabra y el viento, su destino.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          dynamicAmount: "self-force",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8795,
    torSlug: "espartaco",
    catalogueName: "espartaco",
  },
} satisfies IMyloCardEntry;
