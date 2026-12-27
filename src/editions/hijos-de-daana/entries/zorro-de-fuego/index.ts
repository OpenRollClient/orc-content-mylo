import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "081",
  name: {
    en: "Zorro de Fuego",
    es: "Zorro de Fuego",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Zorro de Fuego entra en juego, ambos jugadores deben poner el Aliado de mayor fuerza en la parte superior de su Mazo Castillo.",
  flavorText:
    "Extrañas criaturas se esconden en los eternos bosques de Irlanda.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["HighestForce"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          toZone: "castle",
          placement: "castle-top",
          fromZones: ["Attack", "Defense"],
        },
        {
          kind: "move-card",
          amount: 1,
          toZone: "castle",
          target: {
            side: "opposing",
            area: "single",
            flags: ["HighestForce"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          opponentChooses: 1,
          fromZones: ["Attack", "Defense"],
          placement: "castle-top",
        },
      ],
    },
  ],
  source: {
    recordId: 8938,
    torSlug: "zorro_de_fuego",
    catalogueName: "zorro de fuego",
  },
} satisfies IMyloCardEntry;
