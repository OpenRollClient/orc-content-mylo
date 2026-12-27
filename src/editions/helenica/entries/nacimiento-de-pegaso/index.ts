import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Nacimiento de Pegaso",
    es: "Nacimiento de Pegaso",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Nacimiento de Pegaso para que tu oponente no pueda ver tu mano por el resto del juego.",
  flavorText:
    "El fantástico nacimiento del corcel volador, el mal puede dar paso al bien.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "own",
            hideHand: 1,
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 1570,
    torSlug: "nacimiento-de-pegaso",
    catalogueName: "nacimiento de pegaso",
  },
} satisfies IMyloCardEntry;
