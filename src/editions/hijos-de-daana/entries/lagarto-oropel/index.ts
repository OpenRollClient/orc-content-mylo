import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Lagarto Oropel",
    es: "Lagarto Oropel",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia si Lagarto Oropel porta Arma, puedes pagar 4 Oros para que tu oponente bote dos cartas.",
  flavorText:
    "Un depredador camina libremente por los bosques, nada escapa a sus metálicas garras.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 4,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 50,
      condition: {
        kind: "has-attached-weapon",
        count: 1,
      },
    },
  ],
  source: {
    recordId: 9026,
    torSlug: "lagarto_oropel",
    catalogueName: "lagarto oropel",
  },
} satisfies IMyloCardEntry;
