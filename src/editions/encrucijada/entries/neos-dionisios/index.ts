import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "329",
  name: {
    en: "Neos Dionisios",
    es: "Neos Dionisios",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Para declarar a Neos Dionisios atacante o bloqueador debes pagar 2 Oros.",
  flavorText:
    "El poderoso monarca fue el primer Prolomeo en tener que lidiar con la presencia de un nuevo cónsul romano, llamado Cayo Julio César.",
  behavior: [],
  rules: {
    combat: {
      blockGold: 2,
    },
    attackCosts: [
      {
        kind: "gold",
        amount: 2,
      },
    ],
  },
  source: {
    recordId: 9316,
    torSlug: "neos_dionisios",
    catalogueName: "neos dionisios",
  },
} satisfies IMyloCardEntry;
