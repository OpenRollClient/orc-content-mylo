import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Lanza de Osiris",
    es: "Lanza de Osiris",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que el portador sea afectado por una Habilidad oponente, puedes desterrar Lanza de Osiris para anular esa Habilidad, y tu oponente debe botar 3 cartas.",
  flavorText:
    "El blanco fuego de Osiris entre en la tierra y la fecundó. Los hijos del mundo crecieron fuertes, llenos de luz. Algunos, incluso, llevan el poema del viejo dios en sus gargantas.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      triggerFilter: {
        side: "opposing",
      },
      responseTriggers: ["card-play", "ability-activation"],
      responseAffectsBearer: 1,
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1811,
    torSlug: "lanza-de-osiris",
    catalogueName: "lanza de osiris",
  },
} satisfies IMyloCardEntry;
