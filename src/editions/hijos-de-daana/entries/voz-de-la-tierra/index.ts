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
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "Daana Anniversary. Inspect the opposing hand and shuffle one Ally costing at most four into its Castle.",
  ],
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
          kind: "look-and-reorder",
          inspectOnly: 1,
          amount: 0,
          dynamicAmount: "opposing-hand-count",
          fromZones: ["Hand"],
          target: { side: "opposing", area: "all", flags: [], lineage: "none" },
        },
        {
          kind: "move-card",
          select: 1,
          amount: 1,
          minCount: 1,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Ally"],
            maxCost: 4,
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
