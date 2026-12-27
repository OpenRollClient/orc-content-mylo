import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Sir Gareth",
    es: "Sir Gareth",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 0,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment"],
  abilityNotes: ["Gareth can carry 2 Weapons."],
  abilityTextEs: "Sir Gareth puede portar dos armas.",
  flavorText:
    "Sus intenciones no son altruistas, es cierto, pero sigue siendo un caballero importante en la corte.",
  rules: {
    weaponCapacityBonus: 1,
  },
  behavior: [],
  source: {
    recordId: 1430,
    torSlug: "sir-gareth",
    catalogueName: "sir gareth",
    unityArtworkId: 554,
  },
} satisfies IMyloCardEntry;
