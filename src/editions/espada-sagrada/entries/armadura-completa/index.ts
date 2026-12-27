import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "140",
  name: {
    en: "Full Plate Armor",
    es: "Armadura Completa",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "protection"],
  abilityNotes: ["The bearer is immune to abilities of opposing Allies."],
  abilityTextEs:
    "El portador de Armadura Completa no puede ser afectado por habilidades de Aliados oponentes.",
  flavorText:
    "Y vieron su armadura brillante acercándose al campamento, todos estaban preparados y bien armados, listos para la batalla…fue justo así como murieron.",
  rules: {
    flags: ["BearerImmuneOpposingAllyAbilities"],
  },
  behavior: [],
  source: {
    recordId: 1416,
    torSlug: "armadura-completa",
    catalogueName: "armadura completa",
    unityArtworkId: 540,
  },
} satisfies IMyloCardEntry;
