import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Ravido",
    es: "Ravido",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block", "destroy"],
  abilityNotes: [
    "Rávido must attack on entry.",
    "Destroy it at the end of that turn.",
  ],
  abilityTextEs:
    "Cuando Rávido entra en juego, debe ser declarado atacante y destruirlo al final del turno.",
  flavorText:
    "El Dragón Espíritu da vida a lo que toca y conduce a los dragones en su camino al más allá.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1449,
    torSlug: "ravido",
    catalogueName: "ravido",
    unityArtworkId: 573,
  },
} satisfies IMyloCardEntry;
