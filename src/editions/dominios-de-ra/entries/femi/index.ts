import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "175",
  name: {
    en: "Femi",
    es: "Femi",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Femi para que uno de tus Tótem o Arma en juego no pueda ser afectado por Habilidades oponentes hasta la Fase Final.",
  flavorText:
    "¿Y si el amor trascendiera a la muerte? ¿Y si un fantasma habitase el templo de Isis? ¿Y si ese fantasma es la persona que tu llamaste amada?.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon", "Totem"],
          },
          duration: "turn",
          protectionFlags: ["ImmuneOpposingEffects"],
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1923,
    torSlug: "femi",
    catalogueName: "femi",
  },
} satisfies IMyloCardEntry;
