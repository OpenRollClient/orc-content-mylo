import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "188",
  name: {
    en: "Flota Helenica",
    es: "Flota Helenica",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tienes más de una copia de un Aliado en juego, estos Aliados ganan 1 a la fuerza.",
  flavorText:
    "Una alianza se ha formado, la Liga de Delfos está lista para dar batalla a un poderoso enemigo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            minCopiesInPlay: 2,
          },
          duration: "turn",
        },
      ],
      condition: {
        kind: "copies-in-play",
        count: 2,
        side: "own",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 1700,
    torSlug: "flota-helenica",
    catalogueName: "flota helenica",
  },
} satisfies IMyloCardEntry;
