import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Idmon el Adivino",
    es: "Idmon el Adivino",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [
    "Reveal the top card to both players. A declined Hero stays on top of the Castle.",
  ],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes mirar la primera carta de tu Mazo Castillo: si es un Aliado de raza Héroe, puedes ponerlo en juego sin pagar su coste; si la carta no es un Héroe, destrúyela.",
  flavorText:
    "El clarividente ayuda a los Argonautas en su viaje, no todos los heroes deben ser músculo y fuerza.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "hero",
            flags: [],
            kindFlags: ["Ally"],
          },
          minCount: 0,
          maxCount: 1,
          optional: 1,
          keepUnchosen: 1,
          matchZone: "defense",
          matchPlacement: "free-play",
          missZone: "graveyard",
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1604,
    torSlug: "idmon-el-adivino",
    catalogueName: "idmon el adivino",
  },
} satisfies IMyloCardEntry;
