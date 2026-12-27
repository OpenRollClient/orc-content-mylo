import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Elven Boots",
    es: "Botas Élficas",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "attack-or-block"],
  abilityNotes: ["The bearer can be declared as an attacker."],
  abilityTextEs:
    "El portador de Botas Elficas puede ser declarado como atacante.",
  flavorText:
    "No harás ruido en batalla alguna, podrás correr tres veces más que cualquier hombre, tan sólo debes ser justo y noble para poder usarlas.",
  rules: {
    protectionFlags: ["BearerAttackOnEntry"],
  },
  behavior: [],
  source: {
    recordId: 1418,
    torSlug: "botas-elficas",
    catalogueName: "botas elficas",
    unityArtworkId: 542,
  },
} satisfies IMyloCardEntry;
