import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "208",
  name: {
    en: "Daga de Seth",
    es: "Daga de Seth",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Daga de Seth gana 2 a la fuerza. Si el portador es de raza Eterno, en tu Fase de Vigilia, puedes descartar una carta para que sea Imbloqueable hasta la Fase Final.",
  flavorText:
    "Cortaré en pedazos tu cuerpo, maldito dios solar. No soporto tu luz brillando en cada rincón del reino.",
  rules: {
    forceModifiers: [
      {
        amount: 2,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          cardFlags: ["Unblockable"],
          duration: "turn",
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            bearerOnly: 1,
          },
        },
      ],
      condition: {
        kind: "bearer-matches",
        lineage: "eternal",
      },
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1956,
    torSlug: "daga-de-seth",
    catalogueName: "daga de seth",
  },
} satisfies IMyloCardEntry;
