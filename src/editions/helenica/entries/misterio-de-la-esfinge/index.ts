import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Misterio de la Esfinge",
    es: "Misterio de la Esfinge",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Nombra una carta. Si tu oponente la tiene en su mano, debe botar 6 cartas de su Mazo Castillo. Y si no la tiene, debes botar 6 cartas de tu Mazo Castillo.",
  flavorText: "Adivina y vivirás, un error y serás devorado.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-name",
        },
        {
          kind: "mill-opponent",
          amount: 6,
          ifNamedInHand: 1,
        },
        {
          kind: "mill-self",
          amount: 6,
          ifNamedAbsent: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1571,
    torSlug: "misterio-de-la-esfinge",
    catalogueName: "misterio de la esfinge",
  },
} satisfies IMyloCardEntry;
