import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Fireball",
    es: "Bola de Fuego",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["Destroy a card in play other than Gold."],
  abilityTextEs: "Destruye una carta en juego, que no sea un oro.",
  flavorText:
    "El poder de Merlín ilumina el reino, pero si es necesario, el mago borrará del mapa a cualquier osado que se atreva a desafiarlo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["AnyNonGold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1320,
    torSlug: "bola-de-fuego",
    catalogueName: "bola de fuego",
    unityArtworkId: 444,
  },
} satisfies IMyloCardEntry;
