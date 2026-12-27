import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "136",
  name: {
    en: "Espada Noble",
    es: "Espada Noble",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si su portador es destruido, tu oponente debe botar 3 cartas.",
  flavorText:
    "Extraordinaria, refulge en la oscuridad separando el bien del mal.",
  behavior: [
    {
      trigger: "bearer-leaves-play",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1648,
    torSlug: "espada-noble",
    catalogueName: "espada noble",
  },
} satisfies IMyloCardEntry;
