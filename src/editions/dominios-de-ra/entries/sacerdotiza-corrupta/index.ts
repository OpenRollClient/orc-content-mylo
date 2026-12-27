import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "196",
  name: {
    en: "Sacerdotiza Corrupta",
    es: "Sacerdotiza Corrupta",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destruye un Aliado de raza Sacerdote en juego.",
  flavorText:
    "Manchaste tu hogar, tu posición protectora de Selkis. Tomaste el veneno del escorpión cuando debiste sólo tomar su sabiduría. Ahora quieres que todos tomemos tu camino.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "priest",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1944,
    torSlug: "sacerdotiza-corrupta",
    catalogueName: "sacerdotiza corrupta",
  },
} satisfies IMyloCardEntry;
