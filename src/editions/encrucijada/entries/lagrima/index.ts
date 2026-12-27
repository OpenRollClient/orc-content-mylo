import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "362",
  name: {
    en: "Lagrima",
    es: "Lagrima",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador pierde su habilidad y gana 2 a la fuerza.",
  flavorText:
    "Esta hoja no te fallará, lo prometo hermano, el mismo Ptolomeo defendió Asiria con ella.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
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
          duration: "while-source-in-play",
        },
      ],
    },
  ],
  source: {
    recordId: 9349,
    torSlug: "lagrima",
    catalogueName: "lagrima",
  },
} satisfies IMyloCardEntry;
