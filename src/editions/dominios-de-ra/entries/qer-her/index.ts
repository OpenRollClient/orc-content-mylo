import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Qer-Her",
    es: "Qer-Her",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: ["Exhume"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puedes destruir a Qer-Her para subir a la Mano un Aliado oponente. En tu Fase de Vigilia, si Qer-Her está en tu Cementerio, puedes pagar 3 Oros para ponerlo en juego sin pagar su coste.",
  flavorText:
    "Ni hombre, ni dios, ¿Qué soy? Busco las respuestas en el mundo de los espíritus, si es necesario me transformaré en el demonio de las cavernas, eso es más fácil que vivir esta terrible existencia.",
  rules: {
    flags: ["Exhume"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          fromZones: ["InPlay"],
          toZone: "hand",
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1783,
    torSlug: "qer-her",
    catalogueName: "qer-her",
  },
} satisfies IMyloCardEntry;
