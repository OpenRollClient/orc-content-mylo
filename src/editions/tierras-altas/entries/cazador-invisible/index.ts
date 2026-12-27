import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "349",
  name: {
    en: "Cazador Invisible",
    es: "Cazador Invisible",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes buscar una carta en tu mazo castillo, ponerla en tu mano y jugarla el mismo turno. Si no es jugada, debes botar 3 cartas de tu mazo castillo.",
  flavorText:
    "Este hechizo te traera de vuelta cualquir cosa que hayas perdido",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
          },
          fromZones: "castle",
          toZone: "hand",
          optional: 1,
        },
        {
          kind: "mill-self",
          amount: 3,
          timing: "turn-end",
          binding: "selection",
          ifUnplayed: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9206,
    torSlug: "cazador_invisible",
    catalogueName: "cazador invisible",
  },
} satisfies IMyloCardEntry;
