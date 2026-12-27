import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Yelmo de Legionario",
    es: "Yelmo de Legionario",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Yelmo de Legionario sólo puede ser portada por un Aliado de Raza Héroe. En respuesta a que tu oponente tenga 5 o menos cartas en su Mazo Castillo, puedes desterrar Yelmo de Legionario para que tu oponente bote las cartas.",
  flavorText:
    "Roma conquistará a sus enemigos, y una sola frase se escuchará en el mundo: Ave César.",
  rules: {
    equipGate: {
      lineage: "hero",
    },
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 5,
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "max-zone-count",
        count: 5,
        zones: ["Castle"],
        side: "opposing",
      },
    },
  ],
  source: {
    recordId: 8825,
    torSlug: "yelmo_de_legionario",
    catalogueName: "yelmo de legionario",
  },
} satisfies IMyloCardEntry;
