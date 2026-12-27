import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "212",
  name: {
    en: "Pertiga",
    es: "Pertiga",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador de Pértiga no puede atacar.",
  flavorText:
    "Entrenarse en las armas es una ciencia difícil, se debe contar con mucha paciencia y constancia.",
  rules: {
    combatFlags: ["BearerCannotAttack", "AllowOpposingEquip"],
  },
  behavior: [],
  source: {
    recordId: 1724,
    torSlug: "pertiga",
    catalogueName: "pertiga",
  },
} satisfies IMyloCardEntry;
