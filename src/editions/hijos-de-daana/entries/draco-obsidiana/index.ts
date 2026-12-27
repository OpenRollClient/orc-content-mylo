import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Draco Obsidiana",
    es: "Draco Obsidiana",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, si Balor está en juego puedes tomar un Aliado de tu Cementerio y barájalo en tu Mazo Castillo.",
  flavorText:
    "Creado por los druidas de Balor con un solo objeto: defender a su siniestro señor.",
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
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "any",
        cardNameKey: "balor",
      },
    },
  ],
  source: {
    recordId: 9027,
    torSlug: "draco_obsidiana",
    catalogueName: "draco obsidiana",
  },
} satisfies IMyloCardEntry;
