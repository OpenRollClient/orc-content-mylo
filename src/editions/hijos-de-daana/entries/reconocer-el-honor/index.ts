import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "204",
  name: {
    en: "Reconocer el Honor",
    es: "Reconocer el Honor",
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
    "Puedes destruir dos de tus Aliados de raza Sombra para que tu oponente bote 4 cartas.",
  flavorText:
    "Eres mejor que yo, pues la rectitud de tus actos han salvado al reino, cosa que yo jamás hubiese podido hacer. Eres el digno señor de estas tierras.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
      activationCosts: [
        {
          kind: "destroy-own",
          amount: 2,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
          lineage: "shadow",
        },
      ],
    },
  ],
  source: {
    recordId: 9061,
    torSlug: "reconocer_el_honor",
    catalogueName: "reconocer el honor",
  },
} satisfies IMyloCardEntry;
