import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "140",
  name: {
    en: "Totem de Fenix",
    es: "Totem de Fenix",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Tótem de Fénix esté en juego, en tu Fase de Vigilia y sólo una vez por turno, puedes pagar 2 de oro para barajar 2 cartas del Cementerio en tu Mazo Castillo.",
  flavorText:
    "El oriente del mediterráneo está lleno de pequeños santuarios al ave eterna.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 2,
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
          minCount: 2,
          maxCount: 2,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1652,
    torSlug: "totem-de-fenix",
    catalogueName: "totem de fenix",
  },
} satisfies IMyloCardEntry;
