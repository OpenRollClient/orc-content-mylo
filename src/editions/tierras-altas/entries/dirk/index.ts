import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "319",
  name: {
    en: "Dirk",
    es: "Dirk",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Dirk gana 1 a la fuerza por cada Arma en juego.",
  flavorText:
    "Clavé mi larga daga en su pecho, nada dijo simplemente suspiró. Así debe morir un traidor.",
  behavior: [],
  deferredReason:
    "Bearer gains +1 force per Weapon in play across both players (no BearerPerZoneCard / BearerPerKindInPlay force condition).",
  source: {
    recordId: 9176,
    torSlug: "dirk",
    catalogueName: "dirk",
  },
} satisfies IMyloCardEntry;
