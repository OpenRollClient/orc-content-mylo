import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "170",
  name: {
    en: "Yey",
    es: "Yey",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, mira la primera carta de tu Mazo Castillo. Si es un Aliado de raza Faraón, puedes pagar 3 Oros para ponerlo en juego sin pagar su coste. Si es de otro tipo, la carta debe ser barajada.",
  flavorText:
    "Investigaré el crimen, no dejaré que la muerte del faraón pase sin ser vengada. Mi vida no es importante, la memoria sí.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "pharaoh",
            kindFlags: ["Ally"],
          },
          matchGoldCost: 3,
          keepUnchosen: 1,
          optional: 1,
          matchZone: "defense",
          matchPlacement: "free-play",
          missZone: "castle",
          missPlacement: "castle-shuffle",
        },
      ],
      condition: {
        kind: "during-vigil",
      },
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1918,
    torSlug: "yey",
    catalogueName: "yey",
  },
} satisfies IMyloCardEntry;
