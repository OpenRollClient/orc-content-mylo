import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "216",
  name: {
    en: "Light Horse",
    es: "Caballo Ligero",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "attack-or-block"],
  abilityNotes: ["The bearer is unblockable."],
  abilityTextEs: "Su portador se considera imbloqueable.",
  flavorText:
    "Seamos uno con el hermano viento, así me desprendo de mis ataduras para combatir con honor, libre de dolor.",
  rules: {
    flags: ["BearerUnblockable"],
  },
  behavior: [],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1492,
    torSlug: "caballo-ligero",
    catalogueName: "caballo ligero",
    unityArtworkId: 616,
  },
} satisfies IMyloCardEntry;
