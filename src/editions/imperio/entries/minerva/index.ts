import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Minerva",
    es: "Minerva",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno y si tienes a Júpiter en juego, puedes mostrar tu mano para descartar 2 cartas de tu oponente al azar.",
  flavorText:
    "Hija de Júpiter, es la poderosa señora de la inteligencia y la estrategia; así como de las artes.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
        {
          kind: "discard-cards",
          amount: 2,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          random: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "own",
        cardNameKey: "jupiter",
      },
    },
  ],
  source: {
    recordId: 8816,
    torSlug: "minerva",
    catalogueName: "minerva",
  },
} satisfies IMyloCardEntry;
