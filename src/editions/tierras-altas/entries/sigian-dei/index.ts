import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "363",
  name: {
    en: "Sigian Dei",
    es: "Sigian Dei",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "El portador de Sigian Dei no puede ser declarado bloqueador.",
  flavorText:
    "El cuchillo de un cazador , lo utilizare valientemente, aun en tiempo de guerra.",
  rules: {
    combatFlags: ["BearerCannotBlock"],
  },
  behavior: [],
  source: {
    recordId: 9220,
    torSlug: "sigian_dei",
    catalogueName: "sigian dei",
  },
} satisfies IMyloCardEntry;
