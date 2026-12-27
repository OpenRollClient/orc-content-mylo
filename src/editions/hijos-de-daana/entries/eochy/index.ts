import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Eochy",
    es: "Eochy",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar Eochy atacante, elige un Aliado oponente para que deba bloquearlo.",
  flavorText:
    "Alto rey de los hombres: ¿cómo fue tu salvaje corazón a enamorarse de un ser imposible?",
  behavior: [],
  deferredReason:
    "Needs interactive target selection on attack declaration binding a chosen opposing Ally to block specifically Eochy.",
  source: {
    recordId: 8968,
    torSlug: "eochy",
    catalogueName: "eochy",
  },
} satisfies IMyloCardEntry;
