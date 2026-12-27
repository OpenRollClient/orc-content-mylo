import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "140",
  name: {
    en: "Doncellas Alegres",
    es: "Doncellas Alegres",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 2 de Oro para que uno de tus Aliados gane 1 a la fuerza hasta la Fase Final.",
  flavorText:
    "Danza hermano, canta, debes reír y debes beber… Disfruta tu vida.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      usesPerTurn: 50,
    },
  ],
  source: {
    recordId: 8997,
    torSlug: "doncellas_alegres",
    catalogueName: "doncellas alegres",
  },
} satisfies IMyloCardEntry;
