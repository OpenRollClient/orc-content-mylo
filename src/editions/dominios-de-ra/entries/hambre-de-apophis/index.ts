import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "197",
  name: {
    en: "Hambre de Apophis",
    es: "Hambre de Apophis",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Hambre de Apophis para que todos los Aliados en juego pierdan su Habilidad y tengan fuerza 0 hasta la Fase Final.",
  flavorText:
    "Tus huesos sucumben a mi poder, debes alimentarte, aunque sea de tus hermanos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1945,
    torSlug: "hambre-de-apophis",
    catalogueName: "hambre de apophis",
  },
} satisfies IMyloCardEntry;
