import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Constantino",
    es: "Constantino",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Constantino esté en juego, si todos tus Aliados son de Raza Héroe, ganan 2 a la fuerza.",
  flavorText:
    "Un hombre con un destino: llevar la cultura romana hasta los rincones más lejanos del mundo.",
  behavior: [],
  rules: {
    forceModifiers: [
      {
        condition: "all-own-allies",
        amount: 2,
        lineage: "none",
        conditionGate: {
          kind: "all-allies-match",
          side: "own",
          lineage: "hero",
        },
      },
    ],
  },
  source: {
    recordId: 8802,
    torSlug: "constantino",
    catalogueName: "constantino",
  },
} satisfies IMyloCardEntry;
