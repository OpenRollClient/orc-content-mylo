import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Carrera de Carros",
    es: "Carrera de Carros",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase Final, dos de tus Aliados atacantes que no hayan sido bloqueados son agrupados.",
  flavorText:
    "Unos pocos corredores valientes merecen ser vitoreados por la multitud.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            unblockedAttacker: 1,
          },
          select: 1,
          maxCount: 2,
          exactCount: 1,
        },
      ],
      responseTriggers: ["final-phase"],
      triggerFilter: {
        side: "any",
      },
    },
  ],
  source: {
    recordId: 8852,
    torSlug: "carrera_de_carros",
    catalogueName: "carrera de carros",
  },
} satisfies IMyloCardEntry;
