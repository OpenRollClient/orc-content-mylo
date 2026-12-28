import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "256",
  name: {
    en: "Pryderi",
    es: "Pryderi",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: ["Fury"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Pryderi puede ser declarado Atacante en el turno en que entra en juego. Cuando Pryderi entra en juego, tu oponente debe botar 3 cartas.",
  flavorText:
    "Un trueno en el cielo anunció su nacimiento, nadie podrá negar su inmenso poder, ni su infinita nobleza.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 9113,
    torSlug: "pryderi",
    catalogueName: "pryderi",
  },
} satisfies IMyloCardEntry;
