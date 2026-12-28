import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Air Dragon",
    es: "Dragón de Aire",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["This Dragon can attack on entry."],
  abilityTextEs: "Dragón del Aire puede atacar cuando entra en juego.",
  flavorText:
    "El firmamento se abre en dos, entonces escuchas la canción de un ser antiguo, arcano. Un ser que con su sabiduría podría iluminar al mundo, pero que ha decidido alejarse…quizás para siempre.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1296,
    torSlug: "dragon-de-aire",
    catalogueName: "dragon de aire",
    unityArtworkId: 420,
  },
} satisfies IMyloCardEntry;
