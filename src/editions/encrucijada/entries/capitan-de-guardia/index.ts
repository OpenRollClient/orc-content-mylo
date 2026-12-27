import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "283",
  name: {
    en: "Capitan de Guardia",
    es: "Capitan de Guardia",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Capitán de Guardia entra en juego, puedes elegir un Aliado para que pierda su habilidad hasta la Fase Final.",
  flavorText:
    "Los hombres de Prolomeo respetaban a todos los habitantes de Alejandría, nadie olvidará jamás que hay una ley sobre los hombres.",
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
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 9270,
    torSlug: "capitan_de_guardia",
    catalogueName: "capitan de guardia",
  },
} satisfies IMyloCardEntry;
