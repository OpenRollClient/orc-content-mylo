import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "347",
  name: {
    en: "Behir",
    es: "Behir",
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
    "Un aliado de Raza dragon gana 2 a la fuerza por el resto del juego",
  flavorText:
    "Un guardian venenoso custodia los tesoros del gran dragon del norte",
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
            lineage: "dragon",
            flags: [],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 9204,
    torSlug: "behir",
    catalogueName: "behir",
  },
} satisfies IMyloCardEntry;
