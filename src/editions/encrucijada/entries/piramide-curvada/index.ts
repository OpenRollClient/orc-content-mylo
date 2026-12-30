import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "316",
  name: {
    en: "Piramide Curvada",
    es: "Piramide Curvada",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder", "look-or-reveal"],
  abilityNotes: [
    "Ra #276. Once during Vigil reveal a Graveyard card and return it to the bottom of your Castle.",
  ],
  abilityTextEs:
    "Sólo puedes tener una Pirámide Curvada en juego. En tu Fase de Vigilia, sólo una vez por turno, puedes mostrar una carta de tu Cementerio a tu oponente para ponerla en la parte inferior de tu Mazo Castillo.",
  flavorText:
    "Es una de las rarezas más grandes de Egipto, pero el misterio es quienes yacen en esas grandes tumbas, cómo era su vida, su muerte y cuáles eran sus esperanzas.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          revealSelection: 1,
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
          placement: "castle-bottom",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
    },
  ],
  source: {
    recordId: 9303,
    torSlug: "piramide_curvada",
    catalogueName: "piramide curvada",
  },
} satisfies IMyloCardEntry;
