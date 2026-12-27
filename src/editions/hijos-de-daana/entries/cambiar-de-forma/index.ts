import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Cambiar de Forma",
    es: "Cambiar de Forma",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tus Aliados de raza Faeries ganan 2 a la fuerza hasta la Fase Final.",
  flavorText:
    "Todos los bendecidos pueden cambiar su apariencia… ser una araña, un halcón o un gigante.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "all",
            lineage: "faerie",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 8899,
    torSlug: "cambiar_de_forma",
    catalogueName: "cambiar de forma",
  },
} satisfies IMyloCardEntry;
