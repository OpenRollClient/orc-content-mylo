import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "345",
  name: {
    en: "Aves de la Noche",
    es: "Aves de la Noche",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Elige uno de tus Aliados en juego para que tu oponente bote tantas cartas como coste tenga.",
  flavorText:
    "Los pájaros sombra dejan caer su poder sobre los tristes mortales, sólo los oscuros dioses de Siria pueden dominar sus fatidicas canciones.",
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
            area: "single",
            lineage: "none",
            flags: [],
          },
          cardFlags: [],
        },
        {
          kind: "mill-opponent",
          amount: 0,
          dynamicAmount: "target-cost",
        },
      ],
    },
  ],
  source: {
    recordId: 9332,
    torSlug: "aves_de_la_noche",
    catalogueName: "aves de la noche",
  },
} satisfies IMyloCardEntry;
