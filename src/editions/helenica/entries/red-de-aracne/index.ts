import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Red de Aracne",
    es: "Red de Aracne",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Durante el resto del juego, no se puede jugar con el Cementerio ni con la Zona de Destierro.",
  flavorText:
    "Oscuros lazos te unen ahora con la sombra, no eres ni serás nunca libre.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            denyZones: ["Graveyard", "Banished"],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 1637,
    torSlug: "red-de-aracne",
    catalogueName: "red de aracne",
  },
} satisfies IMyloCardEntry;
