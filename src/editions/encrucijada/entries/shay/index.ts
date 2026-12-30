import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "257",
  name: {
    en: "Shay",
    es: "Shay",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes mirar las 3 cartas inferiores de tu Mazo Castillo y devolverlas en el orden que quieras. Sólo puedes robar de la parte inferior de tu Mazo Castillo.",
  flavorText:
    "Todo lo conozco, no es fácil hermano, no es algo simple ser el dador de destinos; si llego a pestañar, miles morirán. ¿Quieres ese peso en tu vida? ¿Quieres ser el brazo protector de los dioses?.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 3,
          fromZones: "castle",
          placement: "castle-bottom",
        },
      ],
      condition: {
        kind: "during-vigil",
      },
      usesPerTurn: 1,
    },
  ],
  rules: {
    auras: [
      {
        side: "own",
        drawBottom: 1,
      },
    ],
  },
  source: {
    recordId: 9244,
    torSlug: "shay",
    catalogueName: "shay",
  },
} satisfies IMyloCardEntry;
