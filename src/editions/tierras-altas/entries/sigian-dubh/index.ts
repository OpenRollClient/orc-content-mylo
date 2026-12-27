import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "318",
  name: {
    en: "Sigian Dubh",
    es: "Sigian Dubh",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Sigian Dubh gana 1 a la fuerza. El Aliado que bloquee al portador de Sigian Dubh debe ser destruido en la Fase Final.",
  flavorText:
    "La daga ha cortado la carne de muchos reyes, te aseguro que no tendrá piedad contigo.",
  rules: {
    forceModifiers: [
      {
        amount: 1,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "bearer-blocker-survived",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            bearerBlockerOnly: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9175,
    torSlug: "sigian_dubh",
    catalogueName: "sigian dubh",
  },
} satisfies IMyloCardEntry;
