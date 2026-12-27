import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Barca Dorada",
    es: "Barca Dorada",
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
    "Baraja uno de tus Aliados para buscar en tu Mazo Castillo un Aliado de igual coste y ponerlo en juego sin pagar su coste.",
  flavorText:
    "Ni una lágrima saldrá de mis ojos, el camino de mi vida ha quedado atrás, es cierto, pero he construido mi lugar en la tierra de la vida eterna.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "search-zone",
          amount: 1,
          fromZones: "castle",
          toZone: "defense",
          placement: "free-play",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            equalSelectedCost: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1803,
    torSlug: "barca-dorada",
    catalogueName: "barca dorada",
  },
} satisfies IMyloCardEntry;
