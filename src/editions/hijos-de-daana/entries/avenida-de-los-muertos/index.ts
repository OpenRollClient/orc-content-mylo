import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "202",
  name: {
    en: "Avenida de los Muertos",
    es: "Avenida de los Muertos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destruye un Aliado oponente de fuerza 3.",
  flavorText:
    "Si dejas que recorran sus caminos, ellos no han de interferir en tu vida. Respétalos hijo mío, pues nadie escapa al abrazo de la abuela muerte.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          maxTargetForce: 3,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            minForce: 3,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9059,
    torSlug: "avenida_de_los_muertos",
    catalogueName: "avenida de los muertos",
  },
} satisfies IMyloCardEntry;
