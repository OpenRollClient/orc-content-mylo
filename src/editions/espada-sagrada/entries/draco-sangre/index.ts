import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Blood Drake",
    es: "Draco Sangre",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: ["Fury"],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["This Dragon can attack on entry."],
  abilityTextEs: "Puede atacar cuando entra en juego.",
  flavorText:
    "Planea fríamente sus movimientos, sabe que sólo se triunfa cuando el enemigo está tan frío como la noche que lo vio nacer.",
  rules: {
    flags: ["AttackOnEntry"],
  },
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1438,
    torSlug: "draco-sangre",
    catalogueName: "draco sangre",
    unityArtworkId: 562,
  },
} satisfies IMyloCardEntry;
