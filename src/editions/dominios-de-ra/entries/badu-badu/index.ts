import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "195",
  name: {
    en: "Badu-Badu",
    es: "Badu-Badu",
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
    "Juega Badu-Badu para que uno de tus Aliados gane 4 a la fuerza. En la Fase Final destruye todos tus Aliados en juego.",
  flavorText:
    "Es imposible que algo así pueda existir, pero si es real, mejor mátenlo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 4,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
        {
          kind: "destroy",
          amount: 1,
          timing: "turn-end",
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1943,
    torSlug: "badu-badu",
    catalogueName: "badu-badu",
  },
} satisfies IMyloCardEntry;
