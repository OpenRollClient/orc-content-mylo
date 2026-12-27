import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "039",
  name: {
    en: "Eos",
    es: "Eos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Eos entra en juego, tus Aliados de raza Titán ganan 1 a la fuerza.",
  flavorText:
    "La hija más vital de los Titanes, es el amanecer de los tiempos, la esperanza de un mañana mejor.",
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
            lineage: "titan",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1551,
    torSlug: "eos",
    catalogueName: "eos",
  },
} satisfies IMyloCardEntry;
