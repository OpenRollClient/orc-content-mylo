import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Voz de la Tierra",
    es: "Voz de la Tierra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Voz de la Tierra para mirar la mano de tu oponente. Baraja 2 Aliados de raza Héroe que tenga en su mano.",
  flavorText:
    "La Tierra está viva y sus designios deben ser escuchados, pues ella conoce tus secretos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
          },
          fromZones: ["Hand"],
        },
        {
          kind: "move-card",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            lineage: "hero",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 8910,
    torSlug: "voz_de_la_tierra",
    catalogueName: "voz de la tierra",
  },
} satisfies IMyloCardEntry;
