import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "275",
  name: {
    en: "Yelmo Alejandrino",
    es: "Yelmo Alejandrino",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Yelmo Alejandrino no puede ser afectado por habilidades oponentes.",
  flavorText:
    "Similar al casco griego, este feroz yelmo busca rescatar la vieja fuerza de Aquiles, el poderoso héroe Griego.",
  rules: {
    combatFlags: ["BearerImmuneOpposingEffects"],
  },
  behavior: [],
  source: {
    recordId: 9262,
    torSlug: "yelmo_alejandrino",
    catalogueName: "yelmo alejandrino",
  },
} satisfies IMyloCardEntry;
