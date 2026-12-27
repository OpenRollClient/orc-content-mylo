import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Semhain",
    es: "Semhain",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Tus Oros generan el doble hasta la Fase Final. Carta única.",
  flavorText:
    "Celebrar es lo más importante, el fin del verano, el comienzo de una aventura.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "own",
            doubleReserve: 1,
          },
          duration: "turn",
        },
      ],
    },
  ],
  rules: {
    flags: ["Unique"],
  },
  source: {
    recordId: 8982,
    torSlug: "semhain",
    catalogueName: "semhain",
  },
} satisfies IMyloCardEntry;
