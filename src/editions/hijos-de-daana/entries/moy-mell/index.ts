import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Moy-Mell",
    es: "Moy-Mell",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: ["Errante"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Moy-Mell esté en juego, en tu Fase de Vigilia y sólo una vez por turno, puedes barajar 2 cartas de tu Cementerio con tu Mazo Castillo. No puedes tenter más de una copia de Moy-Mell en juego.",
  flavorText: "El más allá recibe con más aventuras a los héroes caídos.",
  rules: {
    flags: ["Errante"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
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
          },
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 8926,
    torSlug: "moy_-_mell",
    catalogueName: "moy-mell",
  },
} satisfies IMyloCardEntry;
