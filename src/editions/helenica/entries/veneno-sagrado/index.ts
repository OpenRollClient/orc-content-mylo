import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Veneno Sagrado",
    es: "Veneno Sagrado",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destruye uno de tus Aliados en juego, para que tu oponente destruya a su elección 2 de sus Aliados.",
  flavorText:
    "Si mis ideas son equivocadas, si debo perder mis enseñanzas, prefiero entregarme a la madre muerte.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "destroy",
          amount: 2,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          opponentChooses: 1,
          maxCount: 2,
          requireDestroyed: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1635,
    torSlug: "veneno-sagrado",
    catalogueName: "veneno sagrado",
  },
} satisfies IMyloCardEntry;
