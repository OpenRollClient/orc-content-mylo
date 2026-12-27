import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "192",
  name: {
    en: "Huevo del Engaño",
    es: "Huevo del Engaño",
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
    "Un Aliado de raza Desafiante gana 2 a la Fuerza hasta la Fase Final.",
  flavorText:
    "¿Crees que eres astuto? Toma este huevo y verás que lindas sorpresas tiene para ti.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "any",
            area: "single",
            lineage: "challenger",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9049,
    torSlug: "huevo_del_engano",
    catalogueName: "huevo del engao",
  },
} satisfies IMyloCardEntry;
