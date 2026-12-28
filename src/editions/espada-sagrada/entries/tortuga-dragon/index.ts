import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Dragon Turtle",
    es: "Tortuga Dragón",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["This Dragon can attack on entry."],
  abilityTextEs: "Tortuga Dragón puede atacar cuando entra en juego.",
  flavorText: "No te engañes, es inteligente, es malvada y es rápida.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1364,
    torSlug: "tortuga-dragon",
    catalogueName: "tortuga dragon",
    unityArtworkId: 488,
  },
} satisfies IMyloCardEntry;
