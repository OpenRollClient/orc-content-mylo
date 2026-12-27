import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Knum",
    es: "Knum",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados de raza Eterno sea afectado por una Habilidad oponente, puedes desterrar a Knum para anudar esa Habilidad.",
  flavorText:
    'La deidad que dio origen al huevo de donde nació Ra. Él formaba a los hombres y a sus "kas" en su torno de alfarero.',
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
      ],
      responseTriggers: ["card-play", "ability-activation"],
      triggerFilter: {
        side: "opposing",
      },
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      responseTarget: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "eternal",
      },
    },
  ],
  source: {
    recordId: 1828,
    torSlug: "knum",
    catalogueName: "knum",
  },
} satisfies IMyloCardEntry;
