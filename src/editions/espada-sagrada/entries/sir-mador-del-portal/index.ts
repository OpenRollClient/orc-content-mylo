import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "157",
  name: {
    en: "Sir Mador of the Gate",
    es: "Sir Mador del Portal",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 1,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "weapon-attachment"],
  abilityNotes: ["Mador can only block and cannot carry Weapons."],
  abilityTextEs: "Sólo puede bloquear. No puede portar armas.",
  flavorText:
    "Sean veinte, cuarenta o cien, mientras él este en su puesto nadie pasará.",
  rules: {
    flags: ["BlockOnly", "CannotBearWeapon"],
  },
  behavior: [],
  source: {
    recordId: 1433,
    torSlug: "sir-mador-del-portal",
    catalogueName: "sir mador del portal",
    unityArtworkId: 557,
  },
} satisfies IMyloCardEntry;
