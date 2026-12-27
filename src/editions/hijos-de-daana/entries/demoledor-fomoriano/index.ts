import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "160",
  name: {
    en: "Demoledor Fomoriano",
    es: "Demoledor Fomoriano",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El turno que Demoledor Fomoriano entra en juego, todos tus Aliados de raza Sombra en juego pueden ser declarados atacantes.",
  flavorText:
    "Un bruto sacude la tierra, la guerra ha declarado a los inmortales, hasta el Ogro más poderoso tiembla al ver su rostro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "shadow",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["AttackOnEntry"],
        },
      ],
    },
  ],
  source: {
    recordId: 9017,
    torSlug: "demoledor_fomoriano",
    catalogueName: "demoledor fomoriano",
  },
} satisfies IMyloCardEntry;
