import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "093",
  name: {
    en: "Calais y Cetes",
    es: "Calais y Cetes",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase Final, si Calais y Cetes está en tu Línea de Ataque, puedes agruparlo a tu Línea de Defensa.",
  flavorText:
    "Héroes alados, poderosos Argonautas, semidioses de acción y numerosas batallas.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1605,
    torSlug: "calais-y-cetes",
    catalogueName: "calais y cetes",
  },
} satisfies IMyloCardEntry;
