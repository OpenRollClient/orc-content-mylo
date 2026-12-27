import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Olimpiadas",
    es: "Olimpiadas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Baraja uno de tus Aliados de raza Héroe en juego en tu Mazo Castillo, para buscar un Aliado de raza Olímpico en tu Cementerio y colocarlo en tu Línea de Defensa sin pagar su coste.",
  flavorText:
    "En honor a los dioses damos lo mejor de nosotros, tanto en cuerpo como en alma.",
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
            lineage: "hero",
            flags: [],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "olympian",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1562,
    torSlug: "olimpiadas",
    catalogueName: "olimpiadas",
  },
} satisfies IMyloCardEntry;
