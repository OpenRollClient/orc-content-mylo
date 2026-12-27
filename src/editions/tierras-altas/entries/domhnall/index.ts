import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "337",
  name: {
    en: "Domhnall",
    es: "Domhnall",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "En la fase Final puede ser agrupado.",
  flavorText:
    "El heroe de Escocia conocera la muerte tan solo despues de mil batallas, quizas algunos hombres son demasiado grandes para este mundo.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 9194,
    torSlug: "domhnall",
    catalogueName: "domhnall",
  },
} satisfies IMyloCardEntry;
