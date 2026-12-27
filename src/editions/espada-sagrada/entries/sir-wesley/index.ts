import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Sir Wesley",
    es: "Sir Wesley",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment"],
  abilityNotes: ["Wesley cannot carry Weapons."],
  abilityTextEs: "Sir Wesley no puede portar armas.",
  flavorText:
    "El Sajón maneja con justicia su pequeño reino, pero eso no basta para aplacar a los asesinos que cruzan sus tierras.",
  rules: {
    flags: ["CannotBearWeapon"],
  },
  behavior: [],
  source: {
    recordId: 1356,
    torSlug: "sir-wesley",
    catalogueName: "sir wesley",
    unityArtworkId: 480,
  },
} satisfies IMyloCardEntry;
