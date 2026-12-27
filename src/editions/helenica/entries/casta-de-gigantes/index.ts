import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "194",
  name: {
    en: "Casta de Gigantes",
    es: "Casta de Gigantes",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Hasta el final del turno, todos tus Aliados de raza Titán ganan 1 a la fuerza.",
  flavorText:
    "En el seno de la tierra, poderosos seres esperan su momento, conservando su ira para la rebelión.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "titan",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1706,
    torSlug: "casta-de-gigantes",
    catalogueName: "casta de gigantes",
  },
} satisfies IMyloCardEntry;
