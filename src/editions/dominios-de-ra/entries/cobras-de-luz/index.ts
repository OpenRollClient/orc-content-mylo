import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Cobras de Luz",
    es: "Cobras de Luz",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Bota la carta superior de tu Mazo Castillo y destruye un Aliado oponente que tenga un coste igual o inferior que esa carta. Luego, tu oponente bota la carta superior de su Mazo Castillo y destruye uno de tus Aliados que tenga un coste igual o inferior que esa carta.",
  flavorText:
    "Este conjuro es tan poderoso como el espíritu de la tierra. Es más, lo he construido con parte de su poder. No puedes jugar con un poder tan grande, sólo debes usarlo cuando tu enemigo sea presa segura.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            maxMilledCost: 1,
          },
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "destroy",
          amount: 1,
          opponentChooses: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            maxMilledCost: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1871,
    torSlug: "cobras-de-luz",
    catalogueName: "cobras de luz",
  },
} satisfies IMyloCardEntry;
