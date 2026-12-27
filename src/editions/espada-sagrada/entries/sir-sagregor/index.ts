import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "086",
  name: {
    en: "Sir Sagregor",
    es: "Sir Sagregor",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 6,
  force: 8,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment"],
  abilityNotes: ["Sagregor cannot carry Weapons."],
  abilityTextEs: "Sir Sagregor no puede portar armas.",
  flavorText:
    "Algún día conocerá la paciencia y la serenidad…ese día no parece ser próximo.",
  rules: {
    flags: ["CannotBearWeapon"],
  },
  behavior: [],
  source: {
    recordId: 1362,
    torSlug: "sir-sagregor",
    catalogueName: "sir sagregor",
    unityArtworkId: 486,
  },
} satisfies IMyloCardEntry;
