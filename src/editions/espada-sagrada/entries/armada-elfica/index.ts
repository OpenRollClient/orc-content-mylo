import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "180",
  name: {
    en: "Elven Armada",
    es: "Armada Élfica",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Gain 1 Force for every copy of this Ally you have in play."],
  abilityTextEs:
    "Gana + 1 a la fuerza, por cada Armada Élfica que tengas en juego.",
  flavorText:
    "Los guerreros están dispuestos a dar todo por defender lo que queda de su reino.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1456,
    torSlug: "armada-elfica",
    catalogueName: "armada elfica",
    unityArtworkId: 580,
  },
} satisfies IMyloCardEntry;
