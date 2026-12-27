import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Valle de los Reyes",
    es: "Valle de los Reyes",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Valle de los Reyes esté en juego, en tu Fase de Vigilia, sólo una vez por turno, destruye una de tus cartas en juego que no sea Oro para barajar tantas cartas de tu Cementerio en tu Mazo Castillo como coste tenga la carta destruida.",
  flavorText:
    "Y volví el rostro y vi todas las crueldades que hay bajo la capa del cielo, y he aquí que había lágrimas en los que padecían injusticia sin que nadie los consolara, y los que cometían la injusticia eran demasiado poderosos. Y alabé a los muertos, porque habían muerto ya.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["AnyNonGold"],
            lineage: "none",
          },
        },
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "castle",
          placement: "castle-shuffle",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
          },
          dynamicAmount: "target-cost",
          requireDestroyed: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1890,
    torSlug: "valle-de-los-reyes",
    catalogueName: "valle de los reyes",
  },
} satisfies IMyloCardEntry;
