import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "208",
  name: {
    en: "Hacha Ligera",
    es: "Hacha Ligera",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["One Gold. The bearer can attack immediately."],
  abilityTextEs: "El portador de Hacha Ligera puede atacar cuando entra en juego.",
  flavorText:
    "¿Que soy un campesino? Pues sí, pero también soy un Galo y la batalla no he de perder ¡Soy un lobo, no una dulce oveja!.",
  rules: {
    protectionFlags: ["BearerAttackOnEntry"],
  },
  source: {
    recordId: 9065,
    torSlug: "hacha_ligera",
    catalogueName: "hacha ligera",
  },
} satisfies IMyloCardEntry;
